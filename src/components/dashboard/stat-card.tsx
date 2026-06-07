import { type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export type StatCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  /** Optional change indicator, e.g. "+12% this week". */
  delta?: string;
  trend?: "up" | "down" | "neutral";
};

export function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  trend = "neutral",
}: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
          {delta && (
            <p
              className={cn(
                "mt-1 text-xs font-medium",
                trend === "up" && "text-secondary",
                trend === "down" && "text-destructive",
                trend === "neutral" && "text-muted-foreground"
              )}
            >
              {delta}
            </p>
          )}
        </div>
        <div className="grid size-10 place-items-center rounded-lg bg-secondary/10 text-secondary">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
