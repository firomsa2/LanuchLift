import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { PlanStepStatus } from "@/lib/supabase/types";

const map: Record<PlanStepStatus, { variant: BadgeProps["variant"]; label: string }> = {
  pending: { variant: "muted", label: "Pending" },
  in_progress: { variant: "accent", label: "In progress" },
  done: { variant: "success", label: "Done" },
};

export function PlanStepBadge({ status }: { status: PlanStepStatus }) {
  const { variant, label } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
}
