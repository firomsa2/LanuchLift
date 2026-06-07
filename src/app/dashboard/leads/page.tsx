import { PageHeader } from "@/components/dashboard/page-header";
import { LeadsTable } from "./leads-table";

export const metadata = { title: "Lead Management" };

export default function LeadManagementPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Lead Management"
        description="Store, search, filter, and tag every prospect in one place."
      />
      <LeadsTable />
    </div>
  );
}
