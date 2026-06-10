import "server-only";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import type { AppRole, Profile } from "@/lib/supabase/types";

/**
 * Returns the current user's profile row (role, plan, etc.) or null if not
 * authenticated. Server-only.
 */
export async function getCurrentProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (data as Profile) ?? null;
}

/**
 * Gates a server component / action by role. Redirects when the caller is not
 * signed in or lacks the required role.
 */
export async function requireRole(
  role: AppRole | AppRole[],
  redirectTo = "/dashboard"
): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/sign-in");

  const allowed = Array.isArray(role) ? role : [role];
  if (!allowed.includes(profile.role)) redirect(redirectTo);

  return profile;
}

/** Lowercased, trimmed admin allowlist from ADMIN_EMAILS. */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string): boolean {
  return adminEmails().includes(email.trim().toLowerCase());
}

/**
 * Elevate a freshly-created user to admin when their email is allowlisted
 * (ADMIN_EMAILS) or they signed up via a valid, unexpired admin invite token.
 * Uses the service-role client because users can't raise their own role.
 * Safe to call on every sign-in (idempotent) — used by both the email/password
 * signUp action and the OAuth callback (Google).
 */
export async function maybeElevateToAdmin(
  userId: string,
  email: string,
  inviteToken = ""
): Promise<void> {
  let viaInvite = false;

  if (inviteToken) {
    const service = createServiceClient();
    const { data: invite } = await service
      .from("admin_invites")
      .select("*")
      .eq("token", inviteToken)
      .is("accepted_at", null)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle();
    if (invite) {
      viaInvite = true;
      await service
        .from("admin_invites")
        .update({ accepted_at: new Date().toISOString() })
        .eq("id", invite.id);
    }
  }

  if (viaInvite || isAdminEmail(email)) {
    const service = createServiceClient();
    await service.from("profiles").update({ role: "admin" }).eq("id", userId);
  }
}
