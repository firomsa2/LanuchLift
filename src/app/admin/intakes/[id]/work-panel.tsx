"use client";

import { useState, useTransition } from "react";
import {
  CheckCircle2,
  Circle,
  Loader2,
  Plus,
  Trash2,
  Sparkles,
  Save,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  updateStepStatus,
  addStep,
  deleteStep,
  saveStepNotes,
  draftStepWithAI,
} from "@/app/admin/actions";
import type { PlanStep, PlanStepStatus } from "@/lib/supabase/types";

function StepIcon({ status }: { status: PlanStepStatus }) {
  if (status === "done")
    return <CheckCircle2 className="size-5 text-secondary" />;
  if (status === "in_progress")
    return <Loader2 className="size-5 text-accent" />;
  return <Circle className="size-5 text-muted-foreground/40" />;
}

const NEXT: Record<PlanStepStatus, PlanStepStatus> = {
  pending: "in_progress",
  in_progress: "done",
  done: "pending",
};

export function WorkPanel({
  intakeId,
  steps,
}: {
  intakeId: string;
  steps: PlanStep[];
}) {
  const [activeId, setActiveId] = useState<string | null>(
    steps.find((s) => s.status === "in_progress")?.id ?? steps[0]?.id ?? null
  );
  const [adding, setAdding] = useState(false);
  const [pending, startTransition] = useTransition();

  const active = steps.find((s) => s.id === activeId) ?? null;

  return (
    <div className="grid gap-4 md:grid-cols-[260px_1fr]">
      {/* Step list */}
      <div className="space-y-2">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={cn(
              "rounded-lg border p-3 transition-colors",
              activeId === step.id
                ? "border-secondary bg-secondary/5"
                : "border-border"
            )}
          >
            <button
              onClick={() => setActiveId(step.id)}
              className="flex w-full items-start gap-2 text-left"
            >
              <StepIcon status={step.status} />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">
                  Step {i + 1}
                </p>
                <p
                  className={cn(
                    "truncate text-sm font-medium",
                    step.status === "done" &&
                      "text-muted-foreground line-through"
                  )}
                >
                  {step.title}
                </p>
              </div>
            </button>

            {/* Per-step status — change it right here, no need to open the step */}
            <Select
              className="mt-2 h-8 text-xs"
              value={step.status}
              disabled={pending}
              onChange={(e) =>
                startTransition(() =>
                  updateStepStatus(step.id, e.target.value as PlanStepStatus)
                )
              }
              aria-label={`Status for ${step.title}`}
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </Select>
          </div>
        ))}

        {adding ? (
          <form
            action={(fd) =>
              startTransition(async () => {
                await addStep(intakeId, fd);
                setAdding(false);
              })
            }
            className="space-y-2 rounded-lg border border-border p-3"
          >
            <Input name="title" placeholder="Step title" required autoFocus />
            <Input name="description" placeholder="Detail (optional)" />
            <div className="flex gap-2">
              <Button type="submit" variant="brand" size="sm" disabled={pending}>
                Add
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setAdding(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setAdding(true)}
          >
            <Plus className="size-4" />
            Add step
          </Button>
        )}
      </div>

      {/* Active step work area */}
      {active ? (
        <StepWorkArea
          key={active.id}
          intakeId={intakeId}
          step={active}
          pending={pending}
          startTransition={startTransition}
          cycleStatus={() =>
            startTransition(() =>
              updateStepStatus(active.id, NEXT[active.status])
            )
          }
        />
      ) : (
        <div className="grid place-items-center rounded-lg border border-dashed border-border p-10 text-sm text-muted-foreground">
          Add a step to start working this request.
        </div>
      )}
    </div>
  );
}

function StepWorkArea({
  intakeId,
  step,
  pending,
  startTransition,
  cycleStatus,
}: {
  intakeId: string;
  step: PlanStep;
  pending: boolean;
  startTransition: React.TransitionStartFunction;
  cycleStatus: () => void;
}) {
  const [notes, setNotes] = useState(step.notes ?? "");
  const dirty = notes !== (step.notes ?? "");

  return (
    <div className="space-y-4 rounded-lg border border-border p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{step.title}</h3>
          {step.description && (
            <p className="mt-0.5 text-sm text-muted-foreground">
              {step.description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={cycleStatus}
          >
            {step.status === "pending" && "Start"}
            {step.status === "in_progress" && "Mark done"}
            {step.status === "done" && "Reopen"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Delete step"
            disabled={pending}
            onClick={() =>
              startTransition(() => deleteStep(step.id, intakeId))
            }
          >
            <Trash2 className="size-4 text-muted-foreground" />
          </Button>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium">Work / deliverable</label>
          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() =>
              startTransition(() => draftStepWithAI(step.id, intakeId))
            }
          >
            <Sparkles className="size-4" />
            Draft with AI
          </Button>
        </div>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={12}
          placeholder="The output for this step — the ICP, channels, outreach copy… Use “Draft with AI” to get a head start, then refine."
          className="font-mono text-sm"
        />
        <div className="mt-2 flex justify-end">
          <Button
            variant="brand"
            size="sm"
            disabled={pending || !dirty}
            onClick={() =>
              startTransition(() => saveStepNotes(step.id, intakeId, notes))
            }
          >
            <Save className="size-4" />
            {dirty ? "Save" : "Saved"}
          </Button>
        </div>
      </div>
    </div>
  );
}
