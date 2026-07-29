# Padrão DataProvider

Um padrão para organizar Context API no React separando o `value` do contexto por **categoria de dado**. Cada categoria tem uma origem e uma responsabilidade únicas, o que torna o consumo previsível e fácil de escalar.

## As quatro categorias

| Categoria  | Origem              | Contém                                                  |
|------------|---------------------|--------------------------------------------------------|
| `queries`  | `useQuery`          | Estado do servidor: dados assíncronos, `isLoading`, `error` |
| `methods`  | funções do provider | Ações e handlers compartilhados entre componentes      |
| `stored`   | constantes / props  | Parâmetros fixos: config, IDs, feature flags, opções   |
| `state`    | `useState`          | Estado local do cliente, criado e controlado no provider |

A regra de ouro: **cada dado entra em exatamente uma gaveta**, definida pela sua origem, não pelo seu uso.

## Estrutura de arquivos

```
features/orders/
├── OrdersProvider.tsx      # provider + lógica
├── OrdersContext.ts        # createContext + tipos
├── useOrders.ts            # hook consumidor
└── index.ts                # re-exports públicos

hooks/
├── useNamedState.ts        # useState no formato { data, set }
└── useNamedReducer.ts      # useReducer no formato { data, dispatch }
```

## Definição do contexto

```tsx
// OrdersContext.ts
import { createContext } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { Order, OrderFilters } from "./types";
import type { NamedState } from "../../hooks/useNamedState";

export interface OrdersContextValue {
  queries: {
    orders: UseQueryResult<Order[]>;
    orderDetail: UseQueryResult<Order>;
  };
  methods: {
    refreshOrders: () => void;
    selectOrder: (id: string) => void;
    applyFilters: (filters: OrderFilters) => void;
  };
  stored: {
    pageSize: number;
    availableStatuses: readonly string[];
  };
  state: {
    selectedOrderId: NamedState<string | null>;
    filters: NamedState<OrderFilters>;
  };
}

export const OrdersContext = createContext<OrdersContextValue | null>(null);
```

O tipo `NamedState<T>` é `{ data: T; set: Dispatch<SetStateAction<T>> }` — definido junto com o hook, na próxima seção.

## Hooks nomeados

O problema: `useState` retorna uma tupla `[state, setState]`, onde a posição carrega o significado (0 = valor, 1 = setter). Ao espalhar isso pelo `value` do contexto, a posição implícita atrapalha e obriga a desestruturar e renomear tudo à mão. A solução é um hook que já devolve um objeto nomeado, pronto para ser repassado inteiro.

```ts
// hooks/useNamedState.ts
import { useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export interface NamedState<T> {
  data: T;
  set: Dispatch<SetStateAction<T>>;
}

export function useNamedState<T>(initial: T): NamedState<T> {
  const [data, set] = useState<T>(initial);
  return useMemo(() => ({ data, set }), [data]);
}
```

O `useMemo` garante que o objeto só muda quando `data` muda. Sem ele, cada render criaria um `{ data, set }` novo; como esse objeto é repassado direto ao `value` do contexto, isso furaria a memoização do provider e dispararia re-renders desnecessários. O `set` do `useState` já é estável, então não entra nas dependências.

Para estado mais complexo, um gêmeo baseado em reducer mantém a convenção — a chave (`set` vs `dispatch`) revela qual hook está por trás:

```ts
// hooks/useNamedReducer.ts
import { useMemo, useReducer } from "react";
import type { Reducer } from "react";

export interface NamedReducer<S, A> {
  data: S;
  dispatch: React.Dispatch<A>;
}

export function useNamedReducer<S, A>(
  reducer: Reducer<S, A>,
  initial: S
): NamedReducer<S, A> {
  const [data, dispatch] = useReducer(reducer, initial);
  return useMemo(() => ({ data, dispatch }), [data]);
}
```

Convenção: use `{ data, set }` quando a origem é `useState` e `{ data, dispatch }` quando é `useReducer`. Ações compostas (`toggle`, `reset`, etc.) não entram aqui — ficam na gaveta `methods`, para manter os hooks nomeados enxutos.
```

## Implementação do provider

```tsx
// OrdersProvider.tsx
import { useMemo, useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { OrdersContext } from "./OrdersContext";
import { useNamedState } from "../../hooks/useNamedState";
import { fetchOrders, fetchOrderDetail } from "./api";

const PAGE_SIZE = 20;
const AVAILABLE_STATUSES = ["pending", "paid", "shipped", "canceled"] as const;

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  // --- state (useNamedState → { data, set }) ---
  const selectedOrderId = useNamedState<string | null>(null);
  const filters = useNamedState<OrderFilters>({});

  // --- queries (useQuery) ---
  const orders = useQuery({
    queryKey: ["orders", filters.data],
    queryFn: () => fetchOrders(filters.data),
  });

  const orderDetail = useQuery({
    queryKey: ["order", selectedOrderId.data],
    queryFn: () => fetchOrderDetail(selectedOrderId.data!),
    enabled: selectedOrderId.data !== null,
  });

  // --- methods ---
  const refreshOrders = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  }, [queryClient]);

  const selectOrder = useCallback(
    (id: string) => selectedOrderId.set(id),
    [selectedOrderId]
  );

  const applyFilters = useCallback(
    (next: OrderFilters) => filters.set(next),
    [filters]
  );

  // --- montagem do value (memoizado) ---
  const value = useMemo(
    () => ({
      queries: { orders, orderDetail },
      methods: { refreshOrders, selectOrder, applyFilters },
      stored: {
        pageSize: PAGE_SIZE,
        availableStatuses: AVAILABLE_STATUSES,
      },
      state: { selectedOrderId, filters }, // já são { data, set }
    }),
    [orders, orderDetail, refreshOrders, selectOrder, applyFilters, selectedOrderId, filters]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}
```

## Hook consumidor

```tsx
// useOrders.ts
import { useContext } from "react";
import { OrdersContext } from "./OrdersContext";

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) {
    throw new Error("useOrders deve ser usado dentro de <OrdersProvider>");
  }
  return ctx;
}
```

## Uso em componentes

O consumo fica autoexplicativo — o namespace revela a natureza do dado:

```tsx
function OrdersList() {
  const { queries, methods, stored, state } = useOrders();

  if (queries.orders.isLoading) return <Spinner />;

  return (
    <>
      <FilterBar
        statuses={stored.availableStatuses}
        active={state.filters.data}
        onChange={state.filters.set}
      />
      {queries.orders.data?.map((order) => (
        <OrderRow
          key={order.id}
          order={order}
          selected={order.id === state.selectedOrderId.data}
          onClick={() => methods.selectOrder(order.id)}
        />
      ))}
      <button onClick={methods.refreshOrders}>Atualizar</button>
    </>
  );
}
```

## Regras do padrão

1. **Origem define a gaveta.** Veio de `useQuery` → `queries`. É função → `methods`. É constante → `stored`. Veio de `useNamedState`/`useNamedReducer` → `state`. Não classifique pelo uso.
2. **Estado local sempre via hooks nomeados.** Use `useNamedState`/`useNamedReducer` em vez de `useState`/`useReducer` crus, para que cada slice entre no `value` como objeto nomeado (`{ data, set }`) e não como tupla posicional.
3. **`methods` nunca guarda dado, só comportamento.** Se precisar expor um valor derivado, calcule-o e coloque em `state` ou `queries` conforme a origem.
4. **`stored` é imutável durante o ciclo de vida.** Config, flags e constantes. Se muda em runtime, é `state`.
5. **Sempre memoize o `value`.** Sem `useMemo`, todo render recria o objeto e força re-render em todos os consumidores. Os hooks nomeados também memoizam internamente, protegendo cada slice.
6. **Um provider por feature/domínio.** Evite um provider gigante global; componha vários providers pequenos.

## Sobre o nome da quarta categoria

`state` é o nome mais claro (é client state de `useState`). Se quiser um paralelo com `queries`, considere:

- `mutations` — combina esteticamente, mas colide com o conceito de mutation do React Query. Evite se usar essa lib.
- `local` — enfatiza que é estado local, não do servidor.
- `draft` — bom quando o estado representa edição em andamento.

Recomendação: fique com `state` pela legibilidade imediata.

## Variações opcionais

- **Contextos separados por categoria** (`QueriesContext`, `StateContext`) para isolar re-renders quando a performance for crítica.
- **Selector hooks** (`useOrdersQueries()`, `useOrdersMethods()`) para consumir só uma gaveta e reduzir acoplamento.
- **`stored` via props do provider** em vez de constantes fixas, permitindo configuração por instância.
