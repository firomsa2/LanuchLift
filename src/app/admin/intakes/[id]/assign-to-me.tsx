"use client";

import { useTransition } from "react";
import { UserCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { assignToMe } from "@/app/admin/actions";

export function AssignToMe({ intakeId }: { intakeId: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      variant="brand"
      size="sm"
      disabled={pending}
      onClick={() => startTransition(() => assignToMe(intakeId))}
    >
      <UserCheck className="size-4" />
      Assign to me
    </Button>
  );
}
