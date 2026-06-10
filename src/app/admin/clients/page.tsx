import { PageHeader } from "@/components/dashboard/page-header";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { ClientIntake } from "@/lib/supabase/types";
import { RequestList, adminNameMap } from "../request-list";

export const metadata = { title: "All Clients" };

export default async function AllClientsPage() {
  await requireRole("admin");

  const supabase = await createClient();
  const [{ data: intakes }, { data: admins }] = await Promise.all([
    supabase
      .from("client_intakes")
      .select("*")
      .order("created_at", { ascending: false })
      .returns<ClientIntake[]>(),
    supabase.from("profiles").select("id, full_name, email").eq("role", "admin"),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="All Clients"
        description="Every client request, across the whole team."
      />
      <RequestList
        rows={intakes ?? []}
        adminNames={adminNameMap(admins ?? [])}
        emptyTitle="No clients yet"
        emptyHint="Client requests will appear here as they sign up."
      />
    </div>
  );
}
