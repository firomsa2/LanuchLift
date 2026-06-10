"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { Send, Sparkles, Lightbulb, Bot, User } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { sendAgentMessage, askNextAction } from "@/app/admin/actions";
import type { AgentMessage } from "@/lib/supabase/types";

export function AgentChat({
  intakeId,
  messages,
  aiEnabled,
}: {
  intakeId: string;
  messages: AgentMessage[];
  aiEnabled: boolean;
}) {
  const [input, setInput] = useState("");
  const [pending, startTransition] = useTransition();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, pending]);

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    startTransition(() => sendAgentMessage(intakeId, text));
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="grid size-7 place-items-center rounded-lg bg-secondary/10 text-secondary">
          <Sparkles className="size-4" />
        </span>
        <div>
          <p className="text-sm font-semibold">AI strategist</p>
          <p className="text-xs text-muted-foreground">Knows this client</p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
            Ask anything about how to sell this client&apos;s product — the agent
            can draft the ICP, suggest channels, or write outreach. Try the
            buttons below to get started.
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex gap-2.5 text-sm",
              m.role === "user" && "flex-row-reverse"
            )}
          >
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full",
                m.role === "assistant"
                  ? "bg-secondary/10 text-secondary"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {m.role === "assistant" ? (
                <Bot className="size-3.5" />
              ) : (
                <User className="size-3.5" />
              )}
            </span>
            <div
              className={cn(
                "max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2",
                m.role === "assistant"
                  ? "bg-muted text-foreground"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {m.content}
            </div>
          </div>
        ))}

        {pending && (
          <p className="text-xs text-muted-foreground">Agent is thinking…</p>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() => startTransition(() => askNextAction(intakeId))}
          >
            <Lightbulb className="size-4" />
            What should I do next?
          </Button>
        </div>
        <div className="flex items-end gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder={
              aiEnabled
                ? "Ask the agent… (Enter to send)"
                : "Add OPENAI_API_KEY to enable the agent"
            }
            rows={2}
            className="min-h-0 resize-none"
          />
          <Button
            variant="brand"
            size="icon"
            disabled={pending || !input.trim()}
            onClick={send}
            aria-label="Send"
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
