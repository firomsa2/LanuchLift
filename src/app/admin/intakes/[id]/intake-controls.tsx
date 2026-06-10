"use client";

import { useTransition } from "react";

import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { setIntakeStatus, assignAdmin } from "@/app/admin/actions";
import type { IntakeStatus } from "@/lib/supabase/types";

const STATUSES: IntakeStatus[] = ["new", "drafting", "in_progress", "delivered"];
const statusLabel: Record<IntakeStatus, string> = {
  new: "New",
  drafting: "Drafting",
  in_progress: "In progress",
  delivered: "Delivered",
};

export function IntakeControls({
  intakeId,
  status,
  assignedAdminId,
  admins,
}: {
  intakeId: string;
  status: IntakeStatus;
  assignedAdminId: string | null;
  admins: { id: string; full_name: string | null; email: string }[];
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="intake-status">Status</Label>
        <Select
          id="intake-status"
          value={status}
          disabled={pending}
          onChange={(e) =>
            startTransition(() =>
              setIntakeStatus(intakeId, e.target.value as IntakeStatus)
            )
          }
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {statusLabel[s]}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assigned-admin">Assigned to</Label>
        <Select
          id="assigned-admin"
          value={assignedAdminId ?? ""}
          disabled={pending}
          onChange={(e) =>
            startTransition(() =>
              assignAdmin(intakeId, e.target.value || null)
            )
          }
        >
          <option value="">Unassigned</option>
          {admins.map((a) => (
            <option key={a.id} value={a.id}>
              {a.full_name || a.email}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
