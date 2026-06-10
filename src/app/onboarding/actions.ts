"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { getCurrentProfile } from "@/lib/auth";
import { draftPlanSteps } from "@/lib/ai";
import { sendIntakeNotification } from "@/lib/email";

export type IntakeState = { error: string } | null;

/**
 * Client submits their intake → we insert it, auto-draft the plan steps,
 * notify the team (in-app + email), then send them to their tracker.
 *
 * The intake insert is the only thing that must succeed; AI drafting and
 * notifications are best-effort and never roll it back.
 */
export async function submitIntake(
  _prev: IntakeState,
  formData: FormData
): Promise<IntakeState> {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/sign-in");
  if (profile.role === "admin") redirect("/admin");

  const product_name = String(formData.get("product_name") ?? "").trim();
  if (!product_name) return { error: "Product name is required." };

  const intakeData = {
    client_id: profile.id,
    product_name,
    website: String(formData.get("website") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    goals: String(formData.get("goals") ?? "").trim() || null,
    budget: String(formData.get("budget") ?? "").trim() || null,
    status: "drafting" as const,
  };

  const supabase = await createClient();
  const { data: intake, error } = await supabase
    .from("client_intakes")
    .insert(intakeData)
    .select()
    .single();

  if (error) {
    // Unique violation → they already submitted; just send them to the tracker.
    if (error.code === "23505") redirect("/dashboard");
    return { error: error.message };
  }

  // Best-effort side effects (service role for cross-user writes).
  try {
    const steps = await draftPlanSteps(intake);
    const service = createServiceClient();

    await service.from("plan_steps").insert(
      steps.map((s, i) => ({
        intake_id: intake.id,
        position: i,
        title: s.title,
        description: s.description,
      }))
    );

    // Notify every admin: in-app notification + email.
    const { data: admins } = await service
      .from("profiles")
      .select("id, email")
      .eq("role", "admin");

    if (admins && admins.length > 0) {
      await service.from("notifications").insert(
        admins.map((a) => ({
          recipient_id: a.id,
          type: "intake.created",
          payload: { intake_id: intake.id, product_name: intake.product_name },
        }))
      );
      await sendIntakeNotification(
        admins.map((a) => a.email),
        intake
      );
    }
  } catch (e) {
    console.error("Intake post-processing failed:", e);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
