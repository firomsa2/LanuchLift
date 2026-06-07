import { PageHeader } from "@/components/dashboard/page-header";
import { PipelineBoard } from "./pipeline-board";

export const metadata = { title: "CRM Pipeline" };

export default function PipelinePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="CRM Pipeline"
        description="Drag prospects from New Lead all the way to paying Customer."
      />
      <PipelineBoard />
    </div>
  );
}
