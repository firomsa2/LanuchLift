import "server-only";

import { Resend } from "resend";

import type { ClientIntake } from "@/lib/supabase/types";

function appUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

function resendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!key || !from) return null;
  return new Resend(key);
}

/**
 * Notify the team that a new client intake arrived. Best-effort: if Resend
 * isn't configured or the send fails, log and return — the in-app notification
 * already covers the team, so the intake flow never breaks on email.
 */
export async function sendIntakeNotification(
  toAdmins: string[],
  intake: Pick<ClientIntake, "id" | "product_name" | "description">
) {
  const resend = resendClient();
  if (!resend || toAdmins.length === 0) return;

  const link = `${appUrl()}/admin/intakes/${intake.id}`;
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM!,
      to: toAdmins,
      subject: `New client intake: ${intake.product_name}`,
      html: `
        <h2>New client intake</h2>
        <p><strong>${intake.product_name}</strong></p>
        ${intake.description ? `<p>${intake.description}</p>` : ""}
        <p><a href="${link}">Review and assign in the admin dashboard →</a></p>
      `,
    });
  } catch (e) {
    console.error("sendIntakeNotification failed:", e);
  }
}

/** Send an admin invite link. Best-effort, same fallback semantics. */
export async function sendInviteEmail(email: string, token: string) {
  const resend = resendClient();
  if (!resend) return;

  const link = `${appUrl()}/invite/${token}`;
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM!,
      to: [email],
      subject: "You're invited to the LaunchLift team",
      html: `
        <h2>Join the LaunchLift team</h2>
        <p>You've been invited as a team member.</p>
        <p><a href="${link}">Accept your invite →</a></p>
        <p>This link expires in 7 days.</p>
      `,
    });
  } catch (e) {
    console.error("sendInviteEmail failed:", e);
  }
}
