import { CheckCircle2, Circle, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlanStepBadge } from "@/components/dashboard/plan-step-badge";
import type { ClientIntake, PlanStep } from "@/lib/supabase/types";

const intakeStatusLabel: Record<ClientIntake["status"], string> = {
  new: "Received",
  drafting: "Drafting your plan",
  in_progress: "In progress",
  delivered: "Delivered",
};

function StepIcon({ status }: { status: PlanStep["status"] }) {
  if (status === "done")
    return <CheckCircle2 className="size-5 text-secondary" />;
  if (status === "in_progress")
    return <Loader2 className="size-5 animate-spin text-accent" />;
  return <Circle className="size-5 text-muted-foreground/40" />;
}

export function PlanTracker({
  intake,
  steps,
}: {
  intake: ClientIntake;
  steps: PlanStep[];
}) {
  const done = steps.filter((s) => s.status === "done").length;
  const total = steps.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>{intake.product_name}</CardTitle>
              <CardDescription>Your path to customer #1</CardDescription>
            </div>
            <Badge variant="outline">{intakeStatusLabel[intake.status]}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {done} of {total} steps complete
            </span>
            <span className="font-semibold">{pct}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-secondary transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Your plan</CardTitle>
        </CardHeader>
        <CardContent>
          {total === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Our team is drafting your plan. Check back shortly.
            </p>
          ) : (
            <ol className="space-y-3">
              {steps.map((step) => (
                <li
                  key={step.id}
                  className={cn(
                    "flex gap-3 rounded-lg border border-border p-4",
                    step.status === "in_progress" && "border-accent/40 bg-accent/5"
                  )}
                >
                  <StepIcon status={step.status} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p
                        className={cn(
                          "font-medium",
                          step.status === "done" &&
                            "text-muted-foreground line-through"
                        )}
                      >
                        {step.title}
                      </p>
                      <PlanStepBadge status={step.status} />
                    </div>
                    {step.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
