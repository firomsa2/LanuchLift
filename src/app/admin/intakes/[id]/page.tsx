import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { aiEnabled } from "@/lib/ai";
import type {
  ClientIntake,
  PlanStep,
  AgentMessage,
} from "@/lib/supabase/types";
import { WorkPanel } from "./work-panel";
import { AgentChat } from "./agent-chat";
import { IntakeControls } from "./intake-controls";
import { AssignToMe } from "./assign-to-me";

export const metadata = { title: "Request" };

function Field({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm">{value || "—"}</dd>
    </div>
  );
}

export default async function RequestWorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const me = await requireRole("admin");
  const { id } = await params;

  const supabase = await createClient();
  const { data: intake } = await supabase
    .from("client_intakes")
    .select("*")
    .eq("id", id)
    .maybeSingle<ClientIntake>();

  if (!intake) notFound();

  const [{ data: steps }, { data: messages }, { data: admins }] =
    await Promise.all([
      supabase
        .from("plan_steps")
        .select("*")
        .eq("intake_id", id)
        .order("position", { ascending: true })
        .returns<PlanStep[]>(),
      supabase
        .from("agent_messages")
        .select("*")
        .eq("intake_id", id)
        .order("created_at", { ascending: true })
        .returns<AgentMessage[]>(),
      supabase
        .from("profiles")
        .select("id, full_name, email")
        .eq("role", "admin"),
    ]);

  const assignedToMe = intake.assigned_admin_id === me.id;
  const assignee = (admins ?? []).find(
    (a) => a.id === intake.assigned_admin_id
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Back to inbox
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            {intake.product_name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {assignee
              ? `Assigned to ${assignee.full_name || assignee.email}`
              : "Unassigned"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {assignedToMe && <Badge variant="brand">Yours</Badge>}
          {!assignedToMe && <AssignToMe intakeId={intake.id} />}
        </div>
      </div>

      {/* Workspace: left = request + steps, right = AI agent */}
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Client request</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Field label="Website" value={intake.website} />
              <Field label="Budget" value={intake.budget} />
              <div className="sm:col-span-2">
                <Field label="Description" value={intake.description} />
              </div>
              <div className="sm:col-span-2">
                <Field label="Goals" value={intake.goals} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">
                Work the plan{" "}
                <span className="font-normal text-muted-foreground">
                  · the client sees each step&apos;s status
                </span>
              </CardTitle>
              <IntakeControls
                intakeId={intake.id}
                status={intake.status}
                assignedAdminId={intake.assigned_admin_id}
                admins={admins ?? []}
              />
            </CardHeader>
            <CardContent>
              <WorkPanel intakeId={intake.id} steps={steps ?? []} />
            </CardContent>
          </Card>
        </div>

        {/* AI agent — sticky on large screens */}
        <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-7rem)]">
          <Card className="flex h-[600px] flex-col overflow-hidden lg:h-full">
            <AgentChat
              intakeId={intake.id}
              messages={messages ?? []}
              aiEnabled={aiEnabled()}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
