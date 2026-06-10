"use client";

import { useActionState } from "react";
import { AlertCircle, Sparkles } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SubmitButton } from "@/components/auth/submit-button";
import { submitIntake, type IntakeState } from "./actions";

export function IntakeForm() {
  const [state, formAction] = useActionState<IntakeState, FormData>(
    submitIntake,
    null
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="product_name">Product name *</Label>
        <Input id="product_name" name="product_name" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" type="url" placeholder="https://" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">What does it do?</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          placeholder="One or two sentences about your product."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="goals">Your goal</Label>
        <Textarea
          id="goals"
          name="goals"
          rows={2}
          placeholder="e.g. Land my first 5 paying customers in 60 days."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="budget">Monthly budget (optional)</Label>
        <Input id="budget" name="budget" placeholder="e.g. $500/mo" />
      </div>

      {state?.error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </div>
      )}

      <SubmitButton>
        <Sparkles className="size-4" />
        Submit & get my plan
      </SubmitButton>
    </form>
  );
}
