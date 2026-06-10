"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, UserPlus } from "lucide-react";

import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/auth/submit-button";
import { createInvite, type InviteState } from "./actions";

export function InviteForm() {
  const [state, formAction] = useActionState<InviteState, FormData>(
    createInvite,
    null
  );

  return (
    <form action={formAction} className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <Input
          name="email"
          type="email"
          placeholder="teammate@company.com"
          required
        />
        {state?.error && (
          <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
            <AlertCircle className="size-3.5" /> {state.error}
          </p>
        )}
        {state?.ok && (
          <p className="mt-1 flex items-center gap-1 text-sm text-secondary">
            <CheckCircle2 className="size-3.5" /> {state.ok}
          </p>
        )}
      </div>
      <SubmitButton>
        <UserPlus className="size-4" />
        Send invite
      </SubmitButton>
    </form>
  );
}
