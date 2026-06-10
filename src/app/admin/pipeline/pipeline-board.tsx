"use client";

import { useState } from "react";
import { GripVertical } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { demoProspects } from "@/lib/demo-data";

// Pipeline columns from the product spec.
const STAGES = [
  "New Lead",
  "Contacted",
  "Responded",
  "Qualified",
  "Meeting",
  "Proposal",
  "Customer",
  "Lost",
] as const;
type Stage = (typeof STAGES)[number];

type Card = {
  id: string;
  name: string;
  company: string | null;
  position: string | null;
};

// Map demo prospect statuses onto pipeline columns for the initial board.
const statusToStage: Record<string, Stage> = {
  new: "New Lead",
  contacted: "Contacted",
  replied: "Responded",
  interested: "Qualified",
  meeting_scheduled: "Meeting",
  customer: "Customer",
  lost: "Lost",
};

function initialBoard(): Record<Stage, Card[]> {
  const board = Object.fromEntries(
    STAGES.map((s) => [s, [] as Card[]])
  ) as Record<Stage, Card[]>;
  for (const p of demoProspects) {
    const stage = statusToStage[p.status] ?? "New Lead";
    board[stage].push({
      id: p.id,
      name: p.name,
      company: p.company,
      position: p.position,
    });
  }
  return board;
}

export function PipelineBoard() {
  const [board, setBoard] = useState<Record<Stage, Card[]>>(initialBoard);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<Stage | null>(null);

  // TODO: on drop, persist prospect.pipeline_stage_id via a Server Action.
  function moveCard(cardId: string, to: Stage) {
    setBoard((prev) => {
      let moved: Card | undefined;
      const next = Object.fromEntries(
        (Object.entries(prev) as [Stage, Card[]][]).map(([stage, cards]) => {
          const remaining = cards.filter((c) => {
            if (c.id === cardId) {
              moved = c;
              return false;
            }
            return true;
          });
          return [stage, remaining] as [Stage, Card[]];
        })
      ) as Record<Stage, Card[]>;
      if (moved) next[to] = [...next[to], moved];
      return next;
    });
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {STAGES.map((stage) => (
        <div
          key={stage}
          onDragOver={(e) => {
            e.preventDefault();
            setOverStage(stage);
          }}
          onDragLeave={() => setOverStage((s) => (s === stage ? null : s))}
          onDrop={() => {
            if (dragId) moveCard(dragId, stage);
            setDragId(null);
            setOverStage(null);
          }}
          className={cn(
            "flex w-64 shrink-0 flex-col rounded-xl border bg-card transition-colors",
            overStage === stage && "border-secondary bg-secondary/5"
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
            <span className="text-sm font-semibold">{stage}</span>
            <Badge variant="muted" className="text-[10px]">
              {board[stage].length}
            </Badge>
          </div>

          <div className="flex flex-1 flex-col gap-2 p-2">
            {board[stage].map((card) => (
              <div
                key={card.id}
                draggable
                onDragStart={() => setDragId(card.id)}
                onDragEnd={() => {
                  setDragId(null);
                  setOverStage(null);
                }}
                className={cn(
                  "group cursor-grab rounded-lg border border-border bg-background p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing",
                  dragId === card.id && "opacity-50"
                )}
              >
                <div className="flex items-start gap-2">
                  <GripVertical className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{card.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {card.position}
                      {card.company ? ` · ${card.company}` : ""}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {board[stage].length === 0 && (
              <div className="rounded-lg border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
                Drop here
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
