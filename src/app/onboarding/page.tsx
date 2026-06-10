import { redirect } from "next/navigation";

import { Logo } from "@/components/logo";
import { getCurrentProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { IntakeForm } from "./intake-form";

export const metadata = { title: "Get started" };

export default async function OnboardingPage() {
  // Onboarding is for non-admins. (Don't require an exact 'client' role — a
  // legacy role shouldn't bounce; only admins are sent to the admin area.)
  const profile = await getCurrentProfile();
  if (!profile) redirect("/sign-in");
  if (profile.role === "admin") redirect("/admin");

  // Already submitted → straight to the tracker.
  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("client_intakes")
    .select("id")
    .eq("client_id", profile.id)
    .maybeSingle();
  if (existing) redirect("/dashboard");

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="border-b border-border bg-background">
        <div className="container flex h-16 items-center">
          <Logo />
        </div>
      </header>

      <main className="container flex flex-1 items-center justify-center py-12">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight">
            Tell us about your product
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Our team will draft your customer-acquisition plan and start working
            on it. You&apos;ll track every step from your dashboard.
          </p>
          <div className="mt-6">
            <IntakeForm />
          </div>
        </div>
      </main>
    </div>
  );
}
