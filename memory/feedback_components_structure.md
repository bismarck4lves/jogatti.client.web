---
name: feedback-components-structure
description: Naming and structure conventions for component folders in this project
metadata:
  type: feedback
---

Always name component folders `components` (not `componente` or other variations).

Never create a barrel `index.tsx` inside a `components` folder — import each component directly by filename (e.g. `./components/GoogleButton`).

**Why:** User explicitly corrected both: folder name must be `components`, and the barrel index is redundant since direct imports are cleaner and clearer.

**How to apply:** Every time a new feature folder with subcomponents is created, use `components/` as the folder name and import directly without a barrel file.
