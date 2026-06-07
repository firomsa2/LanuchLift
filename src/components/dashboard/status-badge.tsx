import { Badge, type BadgeProps } from "@/components/ui/badge";
import { prospectStatusLabels } from "@/lib/demo-data";
import type { ProspectStatus } from "@/lib/supabase/types";

const statusVariant: Record<ProspectStatus, BadgeProps["variant"]> = {
  new: "muted",
  contacted: "outline",
  replied: "accent",
  interested: "accent",
  meeting_scheduled: "brand",
  customer: "success",
  lost: "destructive",
};

export function StatusBadge({ status }: { status: ProspectStatus }) {
  return (
    <Badge variant={statusVariant[status]}>{prospectStatusLabels[status]}</Badge>
  );
}
