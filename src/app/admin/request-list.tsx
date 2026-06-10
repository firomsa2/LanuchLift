import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import type { ClientIntake, IntakeStatus } from "@/lib/supabase/types";

const statusVariant: Record<IntakeStatus, BadgeProps["variant"]> = {
  new: "accent",
  drafting: "warning",
  in_progress: "brand",
  delivered: "success",
};
const statusLabel: Record<IntakeStatus, string> = {
  new: "New",
  drafting: "Drafting",
  in_progress: "In progress",
  delivered: "Delivered",
};

export function RequestList({
  rows,
  adminNames,
  emptyTitle,
  emptyHint,
  showAssignee = true,
}: {
  rows: ClientIntake[];
  adminNames: Record<string, string>;
  emptyTitle: string;
  emptyHint: string;
  showAssignee?: boolean;
}) {
  if (rows.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="grid size-12 place-items-center rounded-2xl bg-muted">
            <Inbox className="size-6 text-muted-foreground" />
          </div>
          <p className="font-medium">{emptyTitle}</p>
          <p className="text-sm text-muted-foreground">{emptyHint}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Status</TableHead>
            {showAssignee && <TableHead>Assigned</TableHead>}
            <TableHead>Submitted</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((intake) => (
            <TableRow key={intake.id}>
              <TableCell>
                <Link
                  href={`/admin/intakes/${intake.id}`}
                  className="font-medium hover:text-secondary"
                >
                  {intake.product_name}
                </Link>
                {intake.website && (
                  <div className="text-xs text-muted-foreground">
                    {intake.website}
                  </div>
                )}
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant[intake.status]}>
                  {statusLabel[intake.status]}
                </Badge>
              </TableCell>
              {showAssignee && (
                <TableCell className="text-muted-foreground">
                  {intake.assigned_admin_id
                    ? adminNames[intake.assigned_admin_id] ?? "—"
                    : "Unassigned"}
                </TableCell>
              )}
              <TableCell className="text-muted-foreground">
                {new Date(intake.created_at).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <Link
                  href={`/admin/intakes/${intake.id}`}
                  className="inline-flex items-center gap-1 text-sm text-secondary hover:underline"
                >
                  Open <ArrowRight className="size-3.5" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

/** Build an id → display-name map for assignee columns. */
export function adminNameMap(
  admins: { id: string; full_name: string | null; email: string }[]
): Record<string, string> {
  return Object.fromEntries(
    admins.map((a) => [a.id, a.full_name || a.email])
  );
}
