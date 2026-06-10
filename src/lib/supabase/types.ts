/**
 * Database row shapes mirroring `supabase/migrations`.
 *
 * Hand-written for now. Once your Supabase project is linked you can replace
 * this with generated types:
 *   supabase gen types typescript --linked > src/lib/supabase/types.ts
 */

export type AppPlan = "free" | "starter" | "pro";
// 'founder' is legacy (migrated to 'admin' in 0004); kept so old rows type-check.
export type AppRole = "founder" | "admin" | "client";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  plan: AppPlan;
  role: AppRole;
  referral_code: string | null;
  referred_by: string | null;
  created_at: string;
  updated_at: string;
}

// ─────────────────────────────────────────────────────────────
// Service model (0004_service_model.sql + 0005_request_workspace.sql)
// ─────────────────────────────────────────────────────────────

export type IntakeStatus = "new" | "drafting" | "in_progress" | "delivered";
export type PlanStepStatus = "pending" | "in_progress" | "done";

export interface ClientIntake {
  id: string;
  client_id: string;
  product_name: string;
  website: string | null;
  description: string | null;
  goals: string | null;
  budget: string | null;
  status: IntakeStatus;
  assigned_admin_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlanStep {
  id: string;
  intake_id: string;
  position: number;
  title: string;
  description: string | null;
  status: PlanStepStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AgentMessage {
  id: string;
  intake_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface Notification {
  id: string;
  recipient_id: string;
  type: string;
  payload: Record<string, unknown>;
  read_at: string | null;
  created_at: string;
}

export interface AdminInvite {
  id: string;
  email: string;
  token: string;
  invited_by: string | null;
  accepted_at: string | null;
  expires_at: string;
  created_at: string;
}
