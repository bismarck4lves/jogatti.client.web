# Roadmap · Refatoração de Layout (Brand Book → App)

> Fonte da verdade: `docs/jogatti_brand_book_3.html`
> Objetivo: alinhar `src/theme`, componentes de `src/components/ui` e `src/components/Shared`, e telas em `src/pages` às definições de tokens/tipografia/cor/voz/motion do brand book.
>
> Como usar: trabalhar uma fase por vez, de cima para baixo (cada fase depende da anterior). Marcar `[x]` ao concluir. Cada item já aponta o arquivo atual e o alvo do brand book para não precisar reabrir o documento inteiro a cada ponto.

---

## FASE 0 — Fundação de tokens (bloqueia todo o resto)

- [ ] **Paleta de cores divergente do brand book.** `src/theme/index.ts` usa `accent: #C9943A`, `bgPage: #141410`, `textSecondary: #888880` etc. O brand book define `--accent: #E8B86F`, `--accent-warm: #D89A4A`, `--accent-deep: #8C6B3F`, `--bg: #0A0A0B`, `--surface: #121214/#1A1A1D/#232328`, `--text: #F5F5F0`, `--text-dim: #A1A1A8`, `--text-mute: #6B6B72`, `--success: #7FB069`, `--error: #C75A4A`, `--info: #5B8AB5`. Decidir: migrar para a paleta do brand book (breaking visual) ou atualizar o brand book para refletir a decisão real da marca. Isso precisa ser resolvido antes de tocar em componentes.
- [ ] **Fontes não carregadas.** `index.html` não importa nenhuma fonte (Google Fonts ausente). Brand book usa `Familjen Grotesk` (display), `Geist` (sans/UI) e `Geist Mono` (dados/labels). Hoje o app roda em fonte padrão do sistema. Adicionar `<link>`/`@font-face` e três tokens de família (`--display`, `--sans`, `--mono`) equivalentes a `--display`/`--sans`/`--mono` do brand book.
- [ ] **Escala tipográfica não corresponde.** `fontSizes` em `src/theme/index.ts` (`xxs:11 … display:42`) é uma escala fixa em px sem relação com a escala fluida do brand book (`h1: clamp(56px,10vw,128px)`, `h2: clamp(40px,6vw,72px)`, `h3: clamp(24px,3vw,32px)`, body `16-17px`, mono `11-14px`). Definir qual escala vale para o produto (provavelmente uma versão não-fluida adaptada para app mobile-first) e documentar em `theme/index.ts`.
- [ ] **Sem token de espaçamento.** Brand book define `--space-1` a `--space-12` (4/8/12/16/24/32/48px). Hoje espaçamento é ad-hoc via `sx={{ px: 1.5, py: 2 }}` (unidades MUI de 8px) espalhado pelos componentes. Definir uma escala de spacing única e usar em todos os componentes novos/refatorados.
- [ ] **Border-radius sem padrão documentado.** Brand book usa 12px (cards), 8px (botões/inputs), 24px (pills/tags/badges). Componentes atuais usam valores soltos (`ButtonPrimary` = 14px, `Badge` = 20px). Padronizar.
- [ ] **`tabular-nums` ausente.** Brand book exige `font-variant-numeric: tabular-nums` em valores monetários e horários (`.value`, `.amount`, `.card-value`). Verificar se telas com valores (`Payment`, `PaymentSuccess`, `GroupDetail`) já aplicam isso — hoje não há indício em `Copy.tsx`.

## FASE 1 — Componentes base (atoms) em `src/components/ui`

- [ ] **`ButtonPrimary.tsx`** só tem uma variante escura fixa (`colors.bgPage`). Brand book define 4 variantes: `primary` (ink/preto sobre claro), `accent-btn` (âmbar), `ghost` (transparente + borda), `danger` (vermelho erro). Avaliar se o app precisa dessas 4 variantes e refatorar para variant prop em vez de componente único.
- [ ] **`ButtonNext.tsx`** — conferir se segue o mesmo spec de botão (padding, radius, tap target ≥44px) do brand book ou se diverge do `ButtonPrimary`.
- [ ] **`Badge.tsx`** recebe `color`/`backgroundColor` livres por chamada — sem variantes semânticas. Brand book define badges fixos: `confirmed` (verde), `pending` (âmbar), `waitlist` (azul info), `danger` (vermelho), `you` (preto/branco). Migrar para `variant: "confirmed" | "pending" | "waitlist" | "danger" | "you"` com cores vindas do tema, eliminando cor solta nos call-sites.
- [ ] **`Shared/TextField.tsx`** — conferir contra o spec de input do brand book: fundo claro `#FBFAF7`, borda `#E5E5E0`, foco com `border-color` escura + `box-shadow: 0 0 0 3px rgba(10,10,11,0.06)`, erro com borda `--error`. Hoje não está claro se os estados de foco/erro seguem esse padrão.
- [ ] **`Copy.tsx`** — auditar se os tamanhos (`xxs..display`) mapeiam para os papéis corretos de fonte (display vs sans vs mono) conforme a Fase 0, e se pesos de fonte batem com o brand book (700 display headline, 900 para `.em`/accent).

## FASE 2 — Superfícies e estrutura de cor

- [ ] **`Card.tsx` / `MainContainer.tsx` / `BottomSheet.tsx` / `PageToolbar.tsx`** — revisar hierarquia de superfícies. Brand book usa 4 níveis (`bg` → `surface` → `surface-2` → `surface-3`) com bordas `--border`/`--border-strong`. Confirmar que cada componente usa o nível certo (ex.: sheet deve destacar-se do fundo da página).
- [ ] **Telas de pagamento (`src/pages/Payment`, `PaymentSuccess`)** usam paleta clara própria (`paymentBgPage: #EDECE4`, `paymentBgRow: #FFFFFF` etc. em `theme/index.ts`) que não tem equivalente documentado no brand book. Definir se essa paleta "light" do checkout deve virar tokens oficiais no brand book ou ser substituída pelos tokens `light` já descritos lá (`#FBFAF7` como fundo claro de referência).
- [ ] **Cores "soltas" fora do tema** (`statusPago`, `statusPagoBg`, `badgeText`, `badgeBg`, `avatarConfirmed`, `avatarMine` em `theme/index.ts`) não têm origem no brand book. Mapear cada uma para um token oficial (`--success`, `--info`, etc.) ou formalizar como extensão documentada do brand book.

## FASE 3 — Voz e copy

- [ ] Revisar `src/i18n/locales/pt-BR.json` contra as regras de voz da seção 04 (tom "amigo organizado", sem travessão em PT-BR — usar ponto/vírgula/dois-pontos, sem soar "notificação de banco"). Buscar por `—` no arquivo como primeiro filtro.
- [ ] Revisar `src/i18n/locales/en.json` quanto à consistência de tom com a versão PT-BR (o brand book só especifica regras para PT-BR; validar se cabe um adendo para EN).
- [ ] Conferir strings de empty state no app — brand book exige que todo empty state tenha ação concreta (botão de próximo passo), nunca só texto.

## FASE 4 — Motion

- [ ] Levantar todas as transições CSS/MUI atuais (`transition:` em componentes, animações de `BottomSheet`) e comparar com o easing único do brand book: `cubic-bezier(0.16, 1, 0.3, 1)`, com durações por contexto (tap 0.15s, entrada de tela 0.4s, modal/sheet 0.3s, loading spinner 0.8s linear).
- [ ] `BottomSheet.tsx` — validar se a animação é "sobe do rodapé" (`translateY: 100% → 0`, 0.3s) conforme spec de "Sheet bottom-up".
- [ ] Verificar suporte a `prefers-reduced-motion` (hoje aparentemente ausente em qualquer lugar do app).
- [ ] Se existir componente de toast/snackbar, validar spec (`in 0.3s / stay 3000ms / out 0.3s / translateY 10px`).

## FASE 5 — Acessibilidade e QA (gate final por tela)

Usar como checklist de code review para toda tela nova ou refatorada (espelha a seção "Checklist · Pré-deploy" do brand book):

- [ ] Funciona em 320px de largura (iPhone SE)
- [ ] Hierarquia tipográfica clara (uma headline domina; body ≥ 15px; mono só para dado)
- [ ] Âmbar/accent usado só em CTA, métricas-chave e status positivo (não decorativo)
- [ ] Contraste WCAG AA (4.5:1 texto normal, 3:1 texto grande/UI)
- [ ] Numerais tabulares em valores monetários e horários
- [ ] Áreas de toque ≥ 44px
- [ ] Loading state visível apenas acima de 500ms
- [ ] Sem travessão em copy PT-BR

## FASE 6 — Marca (logo/ícone)

- [ ] Conferir se existe um componente de logo (`jogatti-logo`/mark) no app equivalente ao do brand book, com a barra unificada dos "tt" preservada, ou se hoje é só texto/imagem estática.
- [ ] Conferir favicon/app icon (`public/favicon.svg`) contra as variações `dark`/`light`/`amber` descritas na seção "App icon grid" do brand book.

---

## Notas
- Brand book aponta `--info: #5B8AB5` para estado "waitlist", útil para o badge `waitlist` já mapeado na Fase 1.
- Qualquer decisão de "manter cor atual do app em vez do brand book" deve ser refletida de volta no brand book, para ele continuar sendo fonte única da verdade.
