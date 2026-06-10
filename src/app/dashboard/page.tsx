import { redirect } from "next/navigation";

import { PageHeader } from "@/components/dashboard/page-header";
import { PlanTracker } from "@/components/dashboard/plan-tracker";
import { getCurrentProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ClientIntake, PlanStep } from "@/lib/supabase/types";

export const metadata = { title: "Dashboard" };

/**
 * Role dispatcher:
 *   admin                      → /admin
 *   client without an intake   → /onboarding
 *   client with an intake      → read-only status tracker (this page)
 */
export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/sign-in");
  if (profile.role === "admin") redirect("/admin");
  // Any non-admin (client, or a legacy role) is treated as a client below.

  const supabase = await createClient();
  const { data: intake, error: intakeError } = await supabase
    .from("client_intakes")
    .select("*")
    .eq("client_id", profile.id)
    .maybeSingle<ClientIntake>();

  // If the table is missing (migrations not applied) the query errors — show a
  // setup notice here instead of bouncing to /onboarding and looping.
  if (intakeError) {
    return (
      <div className="space-y-4">
        <PageHeader
          title="Almost there"
          description="Your workspace needs one setup step before it's ready."
        />
        <div className="rounded-lg border border-warning/30 bg-warning/10 p-4 text-sm">
          The database isn&apos;t fully set up yet. An admin needs to apply the
          latest migrations (0003 &amp; 0004) in Supabase.
        </div>
      </div>
    );
  }

  if (!intake) redirect("/onboarding");

  const { data: steps } = await supabase
    .from("plan_steps")
    .select("*")
    .eq("intake_id", intake.id)
    .order("position", { ascending: true });

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome${profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`}
        description="Here's where your team is on landing your first paying customer."
      />
      <PlanTracker intake={intake} steps={(steps as PlanStep[]) ?? []} />
    </div>
  );
}
