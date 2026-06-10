import { PageHeader } from "@/components/dashboard/page-header";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ClientIntake } from "@/lib/supabase/types";
import { RequestList, adminNameMap } from "../request-list";

export const metadata = { title: "My Work" };

export default async function MyWorkPage() {
  const me = await requireRole("admin");

  const supabase = await createClient();
  const [{ data: intakes }, { data: admins }] = await Promise.all([
    supabase
      .from("client_intakes")
      .select("*")
      .eq("assigned_admin_id", me.id)
      .order("created_at", { ascending: false })
      .returns<ClientIntake[]>(),
    supabase.from("profiles").select("id, full_name, email").eq("role", "admin"),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Work"
        description="Client requests assigned to you."
      />
      <RequestList
        rows={intakes ?? []}
        adminNames={adminNameMap(admins ?? [])}
        showAssignee={false}
        emptyTitle="Nothing assigned to you yet"
        emptyHint="Open a request from the Inbox and click “Assign to me” to start."
      />
    </div>
  );
}
