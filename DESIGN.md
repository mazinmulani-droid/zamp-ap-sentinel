# AP Sentinel design

Style reference: [Ramp on Refero](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825). We borrow its colours and rules, not its logo, fonts or pictures.

**Idea:** a paper-like finance desk in warm greys, with one yellow highlighter for "act here" and "running now".

**Where the colours live:** `frontend/app/globals.css`. It redefines the Tailwind `slate`, `blue` and `indigo` colours, so the components did not have to change.

| Use | Colour |
|---|---|
| Page | `#f4f2f0` |
| Cards | `#ffffff` |
| Borders | `#e5e2df` |
| Main text | `#1a1919` |
| Quiet text | `#6d6c6b` |
| Main button | `#e4f222` |
| Running stage | `#aab400` |

## Rules

- Yellow is only for the main button and work in progress.
- Green, amber and red are only for Approved, Needs review and Rejected.
- Cards use a thin border, not a shadow.
- Amounts and IDs use the number font so columns line up.

## What we changed from the reference

Ramp uses one colour only; we keep green, amber and red because a reviewer must see the decision at a glance.
