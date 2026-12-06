# AXTREVA TECHNOLOGIES — Design System

## Color Tokens (`src/lib/tokens.ts` & `src/app/globals.css`)

| Token | Hex | Usage |
| --- | --- | --- |
| Primary Background | `#FFFFFF` | Main canvas, cards |
| Secondary Background | `#F5F8FC` | Alternating sections, subtle surfaces |
| Primary Typography | `#0B1020` | Headings, primary copy, dark CTA surfaces |
| Secondary Typography | `#526176` | Body copy, metadata, captions |
| Electric Blue | `#3B82F6` | Primary accents, active indicators, links |
| Cyan Accent | `#36D6E8` | Status dots, logo apex, subtle highlights |
| Border | `#E5EAF2` | 1px structural borders and dividers |

## Typography

- **Display:** `Space Grotesk` (`--font-space-grotesk`) — headings and numeric labels
- **Body / UI:** `Inter` (`--font-inter`) — readable UI and long-form copy
- **Monospace:** `JetBrains Mono` (`--font-jetbrains-mono`) — system codes, architecture labels

## Motion & Interaction Principles

- **Ease Curve:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Tactile Feedback:** `active:scale-[0.98]` on interactive buttons
- **Reduced Motion:** `useReducedMotion()` in `MotionPrimitives.tsx` and `@media (prefers-reduced-motion: reduce)` in `globals.css`
