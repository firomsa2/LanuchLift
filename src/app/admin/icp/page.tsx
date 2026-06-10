import {
  Target,
  Briefcase,
  Building2,
  Globe,
  HeartCrack,
  Trophy,
  Sparkles,
} from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { demoIcp } from "@/lib/demo-data";

export const metadata = { title: "ICP Builder" };

function TagBlock({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Briefcase;
  title: string;
  items: string[];
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="size-4 text-secondary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="muted">
            {item}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}

export default function ICPBuilderPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="ICP Builder"
        description="Your AI-generated Ideal Customer Profile, built from your product."
      >
        <Button variant="brand">
          <Sparkles className="size-4" />
          Regenerate ICP
        </Button>
      </PageHeader>

      {/* Persona summary */}
      <Card className="border-secondary/30 bg-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="size-5 text-secondary" />
            Primary persona
          </CardTitle>
          <CardDescription className="text-base text-foreground">
            {demoIcp.persona}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Industry focus: {demoIcp.industry}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <TagBlock icon={Briefcase} title="Job titles" items={demoIcp.job_titles} />
        <TagBlock
          icon={Building2}
          title="Company sizes"
          items={demoIcp.company_sizes}
        />
        <TagBlock
          icon={Globe}
          title="Geographic markets"
          items={demoIcp.geographies}
        />
        <TagBlock
          icon={HeartCrack}
          title="Pain points"
          items={demoIcp.pain_points}
        />
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Trophy className="size-4 text-secondary" />
              Desired outcomes
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {demoIcp.desired_outcomes.map((o) => (
              <Badge key={o} variant="accent">
                {o}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
