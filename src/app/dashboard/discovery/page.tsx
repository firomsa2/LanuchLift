import {
  Linkedin,
  MessageCircle,
  Twitter,
  Facebook,
  Hash,
  Slack,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { demoLeadSources } from "@/lib/demo-data";
import type { DiscoveryChannel } from "@/lib/supabase/types";

export const metadata = { title: "Customer Discovery" };

const channelIcon: Record<DiscoveryChannel, LucideIcon> = {
  linkedin: Linkedin,
  reddit: MessageCircle,
  twitter: Twitter,
  facebook: Facebook,
  discord: Hash,
  slack: Slack,
  producthunt: Rocket,
};

export default function CustomerDiscoveryPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Customer Discovery"
        description="Exactly where your ideal customers already gather online."
      >
        <Button variant="brand">
          <Sparkles className="size-4" />
          Refresh discovery
        </Button>
      </PageHeader>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demoLeadSources.map((source) => {
          const Icon = channelIcon[source.channel];
          return (
            <Card key={source.channel}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <span className="grid size-8 place-items-center rounded-lg bg-secondary/10 text-secondary">
                    <Icon className="size-4" />
                  </span>
                  {source.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {source.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border px-3 py-2"
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    <Badge variant="muted" className="shrink-0 text-[10px]">
                      {item.hint}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
