# Design System

How to build UI for LaunchLift First Customer OS so it stays consistent and on-brand.

## Brand colors

| Role      | Name          | Hex       | HSL              | Token       |
| --------- | ------------- | --------- | ---------------- | ----------- |
| Primary   | Deep Navy     | `#0F172A` | `222 47% 11%`    | `primary`   |
| Secondary | Emerald Green | `#10B981` | `160 84% 39%`    | `secondary` |
| Accent    | Sky Blue      | `#38BDF8` | `199 92% 60%`    | `accent`    |

**Single source of truth:** CSS variables in [`src/app/globals.css`](../src/app/globals.css).
Tailwind exposes them as semantic tokens in [`tailwind.config.ts`](../tailwind.config.ts).

### Golden rule
**Never hard-code hex colors in components.** Use semantic tokens:
`bg-primary`, `text-secondary`, `border-accent`, `bg-muted`, `text-muted-foreground`,
`bg-card`, `ring-ring`, etc. Opacity modifiers work too: `bg-secondary/10`, `bg-primary/90`.

Raw hex is only allowed in: `globals.css`, the `brand.*` palette in `tailwind.config.ts`, and
`src/lib/brand.ts`.

## When to use each color

- **Primary (Navy)** — default solid buttons, headings on light, footer, dark canvases.
- **Secondary (Emerald)** — the brand action color. Primary CTAs (`<Button variant="brand">`),
  active nav state, success, positive metrics, focus accents.
- **Accent (Sky Blue)** — highlights, badges, focus ring, the hero glow, decorative dots.

## Gradients & surfaces

- `bg-brand-gradient` — Navy → Emerald (hero, CTA banner, sidebar promo).
- `bg-brand-radial` — Sky-blue radial glow overlay on dark surfaces.
- `bg-grid` — subtle grid backdrop for hero / empty states.
- `text-gradient-brand` — Emerald → Sky gradient text for emphasis words.

## Components

shadcn-style primitives live in [`src/components/ui`](../src/components/ui):

| Component | Variants |
| --------- | -------- |
| `Button`  | `default` (navy), `brand` (emerald), `accent` (sky), `outline`, `secondary`, `ghost`, `link`, `destructive` — sizes `sm`/`default`/`lg`/`icon` |
| `Badge`   | `default`, `brand`, `accent`, `outline`, `muted`, `success`, `warning`, `destructive` |
| `Card`    | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` |
| `Input`   | standard text input with brand focus ring |

Dashboard building blocks in [`src/components/dashboard`](../src/components/dashboard):
`Sidebar`, `Topbar`, `MobileNav`, `PageHeader`, `StatCard`, `ModulePlaceholder`.

### Adding a new shadcn component
Either copy from [ui.shadcn.com](https://ui.shadcn.com) and ensure it uses our CSS-variable
tokens, or follow the structure of the existing primitives. Keep `React.forwardRef`, `cn()`,
and `cva` patterns consistent.

## Conventions

- Use `cn()` from `@/lib/utils` for conditional classes.
- Default to **Server Components**; add `'use client'` only for interactivity.
- Radius: `rounded-lg`/`rounded-xl` via the `--radius` token (0.75rem).
- Icons: `lucide-react`, sized `size-4`/`size-5`.
- Typography: Inter (loaded in the root layout as `--font-sans`).
- Spacing: containers use `container` (max 1280px); pages use `space-y-8` between sections.
- Animations: `animate-fade-up` for entrance; keep motion subtle.

## Accessibility

- Maintain contrast: white/`primary-foreground` text on Navy/Emerald; navy text on Sky.
- Every icon-only control needs an `aria-label`.
- Focus ring (`ring-ring`, Sky Blue) must remain visible — don't remove `focus-visible`.
