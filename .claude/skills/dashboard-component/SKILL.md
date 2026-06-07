---
name: dashboard-component
description: Build a new dashboard module, page, or widget for LaunchLift First Customer OS following the established sidebar/topbar shell, StatCard/PageHeader patterns, and product-spec module structure. Use when adding or fleshing out dashboard screens like Product Profile, ICP Builder, Outreach, Leads, Pipeline, or Referrals.
---

# Dashboard Component Builder

Use this skill when adding or building out a dashboard module, page, or widget.

## Architecture

- The dashboard shell is `src/app/dashboard/layout.tsx` → `Sidebar` + `Topbar` + `MobileNav`.
- Navigation is data-driven from `src/lib/nav.ts` (mirrors the product spec modules). **To add
  a module, add it there first** so the sidebar and mobile nav stay in sync.
- Each module is a folder: `src/app/dashboard/<module>/page.tsx`.

## Building a new module page

1. Add the entry to `src/lib/nav.ts` (title, href, lucide icon, description).
2. Create `src/app/dashboard/<module>/page.tsx`.
3. If not yet implemented, use `ModulePlaceholder` and list the spec capabilities:

   ```tsx
   import { Target } from "lucide-react";
   import { ModulePlaceholder } from "@/components/dashboard/module-placeholder";

   export const metadata = { title: "ICP Builder" };

   export default function Page() {
     return (
       <ModulePlaceholder
         title="ICP Builder"
         description="Create AI-generated Ideal Customer Profiles."
         icon={Target}
         capabilities={["Customer persona", "Job titles", "Pain points", "…"]}
       />
     );
   }
   ```

4. When implementing for real, structure the page as:

   ```tsx
   <div className="space-y-8">
     <PageHeader title="…" description="…">
       <Button variant="brand">Primary action</Button>
     </PageHeader>
     {/* metrics row */}
     <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
       <StatCard label="…" value="…" icon={Icon} delta="…" trend="up" />
     </div>
     {/* content cards */}
     <Card>…</Card>
   </div>
   ```

## Available building blocks (`src/components/dashboard`)

- `PageHeader` — title + description + optional actions slot.
- `StatCard` — metric tile (`label`, `value`, `icon`, `delta`, `trend`).
- `ModulePlaceholder` — scaffold for unbuilt modules.
- `Sidebar`, `Topbar`, `MobileNav` — the shell (rarely edited).

Plus `ui/` primitives: `Card*`, `Button`, `Badge`, `Input`.

## Module reference (from product spec)

- **Overview** — metrics: Total Prospects, Outreach Sent, Replies, Meetings, Customers,
  Conversion Rate. Widgets: Recent Activities, New Replies, Tasks, Referrals.
- **Product Profile** — product fields → product summary + acquisition plan.
- **ICP Builder** — persona, titles, sizes, geos, pain points, outcomes (AI).
- **Customer Discovery** — LinkedIn / Reddit / Twitter / Facebook / Discord / Slack / PH.
- **Outreach Generator** — campaign types + first message & 3 follow-ups.
- **Lead Management** — prospect table with search/filter/tags/notes; status enum.
- **CRM Pipeline** — drag-and-drop columns (New Lead → Customer/Lost).
- **Referrals** — link, totals, rewards (free month / credits / cash).

## Rules

- Follow the **design-system** skill for all colors and styling.
- Default to Server Components; add `'use client'` only when interactive (drag-drop, forms).
- Data is placeholder for now; wire to Supabase queries when the backend exists.
- Run `npm run typecheck` and `npm run build` before finishing.

Specs: `docs/product-spec.md` · Data model: `docs/data-model.md`.
