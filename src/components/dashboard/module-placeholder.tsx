import { type LucideIcon } from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Scaffold for a dashboard module that isn't built yet. Lists the planned
 * capabilities from the product spec so the screen is informative, not empty.
 * Replace with the real module UI as each one is implemented.
 */
export function ModulePlaceholder({
  title,
  description,
  icon: Icon,
  capabilities,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
}) {
  return (
    <div className="space-y-8">
      <PageHeader title={title} description={description} />

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-14 text-center">
          <div className="grid size-14 place-items-center rounded-2xl bg-secondary/10 text-secondary">
            <Icon className="size-7" />
          </div>
          <Badge variant="accent">Coming soon</Badge>
          <p className="max-w-md text-sm text-muted-foreground">
            This module is scaffolded and ready to build. Planned capabilities:
          </p>
          <ul className="grid max-w-md gap-2 text-left sm:grid-cols-2">
            {capabilities.map((c) => (
              <li
                key={c}
                className="flex items-start gap-2 text-sm text-foreground"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-secondary" />
                {c}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
