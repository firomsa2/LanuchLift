import { PageHeader } from "@/components/dashboard/page-header";
import { OutreachClient } from "./outreach-client";

export const metadata = { title: "Outreach Generator" };

export default function OutreachGeneratorPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Outreach Generator"
        description="Personalized first message plus three follow-ups for every channel."
      />
      <OutreachClient />
    </div>
  );
}
