"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";
import { sendInviteEmail } from "@/lib/email";

export type InviteState = { error?: string; ok?: string } | null;

export async function createInvite(
  _prev: InviteState,
  formData: FormData
): Promise<InviteState> {
  const profile = await requireRole("admin");
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email) return { error: "Email is required." };

  const supabase = await createClient();
  const { data: invite, error } = await supabase
    .from("admin_invites")
    .insert({ email, invited_by: profile.id })
    .select()
    .single();

  if (error) return { error: error.message };

  await sendInviteEmail(email, invite.token);

  revalidatePath("/admin/invites");
  return { ok: `Invite sent to ${email}.` };
}
