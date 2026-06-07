---
name: design-system
description: Apply LaunchLift First Customer OS brand colors and UI conventions when building or editing any frontend/landing/dashboard UI. Use whenever creating React components, pages, or styling — to keep Deep Navy / Emerald Green / Sky Blue branding consistent and use semantic Tailwind tokens instead of hard-coded colors.
---

# LaunchLift Design System

Use this skill any time you build or change UI in this project (landing page, dashboard,
components). It keeps everything on-brand and consistent.

## Brand colors — use semantic tokens, never raw hex

| Role      | Name          | Hex       | Token       |
| --------- | ------------- | --------- | ----------- |
| Primary   | Deep Navy     | `#0F172A` | `primary`   |
| Secondary | Emerald Green | `#10B981` | `secondary` |
| Accent    | Sky Blue      | `#38BDF8` | `accent`    |

Colors live as CSS variables in `src/app/globals.css` and as Tailwind tokens in
`tailwind.config.ts`. **In components, only use semantic classes** — `bg-primary`,
`text-secondary`, `border-accent`, `bg-muted`, `text-muted-foreground`, `bg-card`, `ring-ring`,
etc. Opacity modifiers are fine (`bg-secondary/10`). Raw hex is allowed ONLY in `globals.css`,
`tailwind.config.ts` (`brand.*`), and `src/lib/brand.ts`.

## Color usage

- **Primary (Navy):** default solid buttons, headings on light, footer, dark canvases.
- **Secondary (Emerald):** the action color — primary CTAs (`<Button variant="brand">`),
  active nav, success, positive metrics.
- **Accent (Sky Blue):** highlights, badges, focus ring, hero glow, decorative dots.

## Reusable helpers (already defined)

- `bg-brand-gradient` — Navy → Emerald (hero, CTA, sidebar promo)
- `bg-brand-radial` — Sky-blue glow overlay
- `bg-grid` — subtle grid backdrop
- `text-gradient-brand` — Emerald → Sky gradient text

## Workflow when adding/editing UI

1. **Reuse primitives** from `src/components/ui` (`Button`, `Card`, `Badge`, `Input`) — check
   their variants before writing new styles.
2. Compose classes with `cn()` from `@/lib/utils`.
3. Default to **Server Components**; add `'use client'` only for hooks/handlers.
4. Pull brand copy from `src/lib/brand.ts`; pull dashboard nav from `src/lib/nav.ts`.
5. Icons: `lucide-react`, sized `size-4`/`size-5`, with `aria-label` for icon-only buttons.
6. Keep the focus ring (Sky Blue) visible — don't strip `focus-visible`.
7. Match the surrounding file's comment density and naming.

## Checklist before finishing

- [ ] No hard-coded hex colors in the component
- [ ] Uses existing `ui/` primitives where possible
- [ ] Light and dark both look correct (tokens resolve automatically)
- [ ] Primary CTA is Emerald (`variant="brand"`)
- [ ] `npm run typecheck` and `npm run build` pass

Full reference: `docs/design-system.md`.
