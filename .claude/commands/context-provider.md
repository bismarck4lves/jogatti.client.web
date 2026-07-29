---
description: Scaffold or refactor a Context API provider following the DataProvider pattern (queries/methods/stored/state) from docs/context-api-patterns.md
argument-hint: <feature/domain name> — o que o contexto deve expor (queries, ações, config fixa, estado local)
---

Read `docs/context-api-patterns.md` in full before doing anything else — it is the single source of truth for this pattern, not this prompt. If it has changed since you last saw it, defer to the file.

Task: $ARGUMENTS

Apply the DataProvider pattern exactly as documented:

1. **Sort every piece of data into exactly one drawer, by origin — never by usage:**
   `useQuery` → `queries` · function → `methods` · constant/prop → `stored` · `useState`/`useReducer` → `state`.
2. **All local state exposed through context must go through `useNamedState`/`useNamedReducer`** (`src/hooks/`), never raw `useState`/`useReducer` — check whether those hooks already exist in `src/hooks/` before writing them; if they exist, reuse them as-is rather than reimplementing, and only add `useNamedReducer` if this feature actually needs reducer-based state.
3. **`methods` holds behavior only, never derived values.** Derived values go in `state` or `queries` per their real origin.
4. **`stored` is immutable for the provider's lifetime.** If it can change at runtime, it's `state`.
5. **Memoize `value`** with `useMemo`, dependency array covering every slice.
6. **One provider per feature/domain** — do not fold this into an existing unrelated provider.

File layout to produce (mirror `features/orders/` in the doc):
```
features/<feature>/
├── <Feature>Provider.tsx
├── <Feature>Context.ts
├── use<Feature>.ts
└── index.ts
```

Before writing code, if the task doesn't make clear what belongs in `queries`, `methods`, `stored`, and `state`, ask — don't guess a provider's shape from a vague ask. Otherwise, go straight to implementation; don't restate the pattern back as a plan.
