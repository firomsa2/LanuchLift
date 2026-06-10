"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";
import {
  agentChat,
  draftStepWork,
  suggestNextAction,
} from "@/lib/ai";
import type {
  IntakeStatus,
  PlanStepStatus,
  ClientIntake,
  PlanStep,
  AgentMessage,
} from "@/lib/supabase/types";

async function adminClient() {
  await requireRole("admin");
  return createClient();
}

export async function updateStepStatus(stepId: string, status: PlanStepStatus) {
  const supabase = await adminClient();
  await supabase.from("plan_steps").update({ status }).eq("id", stepId);
  revalidatePath("/admin/intakes", "layout");
  revalidatePath("/dashboard");
}

export async function addStep(intakeId: string, formData: FormData) {
  const supabase = await adminClient();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;
  const description = String(formData.get("description") ?? "").trim() || null;

  const { data: last } = await supabase
    .from("plan_steps")
    .select("position")
    .eq("intake_id", intakeId)
    .order("position", { ascending: false })
    .limit(1)
    .maybeSingle();

  const position = (last?.position ?? -1) + 1;
  await supabase
    .from("plan_steps")
    .insert({ intake_id: intakeId, title, description, position });

  revalidatePath(`/admin/intakes/${intakeId}`);
}

export async function deleteStep(stepId: string, intakeId: string) {
  const supabase = await adminClient();
  await supabase.from("plan_steps").delete().eq("id", stepId);
  revalidatePath(`/admin/intakes/${intakeId}`);
}

export async function setIntakeStatus(intakeId: string, status: IntakeStatus) {
  const supabase = await adminClient();
  await supabase
    .from("client_intakes")
    .update({ status })
    .eq("id", intakeId);
  revalidatePath(`/admin/intakes/${intakeId}`);
  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function assignAdmin(intakeId: string, adminId: string | null) {
  const supabase = await adminClient();
  await supabase
    .from("client_intakes")
    .update({ assigned_admin_id: adminId })
    .eq("id", intakeId);
  revalidatePath(`/admin/intakes/${intakeId}`);
  revalidatePath("/admin", "layout");
}

/** Assign the current request to the logged-in admin (one-click "I'll take it"). */
export async function assignToMe(intakeId: string) {
  const supabase = await adminClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  await supabase
    .from("client_intakes")
    .update({ assigned_admin_id: user.id, status: "in_progress" })
    .eq("id", intakeId);
  revalidatePath(`/admin/intakes/${intakeId}`);
  revalidatePath("/admin", "layout");
}

/** Save the team's working notes / deliverable for one step. */
export async function saveStepNotes(
  stepId: string,
  intakeId: string,
  notes: string
) {
  const supabase = await adminClient();
  await supabase.from("plan_steps").update({ notes }).eq("id", stepId);
  revalidatePath(`/admin/intakes/${intakeId}`);
}

// ── AI agent (scoped to one request) ──────────────────────────────────────

async function loadIntake(
  intakeId: string
): Promise<ClientIntake | null> {
  const supabase = await adminClient();
  const { data } = await supabase
    .from("client_intakes")
    .select("*")
    .eq("id", intakeId)
    .maybeSingle<ClientIntake>();
  return data ?? null;
}

/** Send a chat message to the agent for this request; persists both turns. */
export async function sendAgentMessage(intakeId: string, message: string) {
  const supabase = await adminClient();
  const intake = await loadIntake(intakeId);
  if (!intake) return;

  const { data: history } = await supabase
    .from("agent_messages")
    .select("role, content")
    .eq("intake_id", intakeId)
    .order("created_at", { ascending: true })
    .returns<Pick<AgentMessage, "role" | "content">[]>();

  const reply = await agentChat(intake, history ?? [], message);

  await supabase.from("agent_messages").insert([
    { intake_id: intakeId, role: "user", content: message },
    { intake_id: intakeId, role: "assistant", content: reply },
  ]);

  revalidatePath(`/admin/intakes/${intakeId}`);
}

/** Draft the deliverable for a step with AI and save it into the step notes. */
export async function draftStepWithAI(stepId: string, intakeId: string) {
  const supabase = await adminClient();
  const intake = await loadIntake(intakeId);
  if (!intake) return;

  const { data: step } = await supabase
    .from("plan_steps")
    .select("title, description, notes")
    .eq("id", stepId)
    .maybeSingle<Pick<PlanStep, "title" | "description" | "notes">>();
  if (!step) return;

  const draft = await draftStepWork(intake, step);
  // Append to any existing notes rather than overwriting the team's work.
  const merged = step.notes ? `${step.notes}\n\n— AI draft —\n${draft}` : draft;
  await supabase.from("plan_steps").update({ notes: merged }).eq("id", stepId);

  revalidatePath(`/admin/intakes/${intakeId}`);
}

/** Ask the agent what to do next; the recommendation is posted into the chat. */
export async function askNextAction(intakeId: string) {
  const supabase = await adminClient();
  const intake = await loadIntake(intakeId);
  if (!intake) return;

  const { data: steps } = await supabase
    .from("plan_steps")
    .select("title, status")
    .eq("intake_id", intakeId)
    .order("position", { ascending: true })
    .returns<Pick<PlanStep, "title" | "status">[]>();

  const rec = await suggestNextAction(intake, steps ?? []);
  await supabase.from("agent_messages").insert([
    { intake_id: intakeId, role: "user", content: "What should I do next?" },
    { intake_id: intakeId, role: "assistant", content: rec },
  ]);

  revalidatePath(`/admin/intakes/${intakeId}`);
}

export async function markNotificationsRead() {
  const supabase = await adminClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  await supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("recipient_id", user.id)
    .is("read_at", null);
  revalidatePath("/admin", "layout");
}
