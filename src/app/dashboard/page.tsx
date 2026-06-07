import Link from "next/link";
import {
  Users,
  Send,
  MessageSquareReply,
  CalendarCheck,
  DollarSign,
  Percent,
  ArrowRight,
} from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function DashboardOverviewPage() {
  // Placeholder data — wire to Supabase queries when the backend is in place.
  const metrics = [
    { label: "Total Prospects", value: "0", icon: Users, delta: "Add your first lead", trend: "neutral" as const },
    { label: "Outreach Sent", value: "0", icon: Send, delta: "No campaigns yet", trend: "neutral" as const },
    { label: "Replies Received", value: "0", icon: MessageSquareReply, delta: "—", trend: "neutral" as const },
    { label: "Meetings Booked", value: "0", icon: CalendarCheck, delta: "—", trend: "neutral" as const },
    { label: "Paying Customers", value: "0", icon: DollarSign, delta: "Your goal: 1", trend: "neutral" as const },
    { label: "Conversion Rate", value: "0%", icon: Percent, delta: "—", trend: "neutral" as const },
  ];

  const tasks = [
    { title: "Complete your Product Profile", href: "/dashboard/product", done: false },
    { title: "Generate your ICP", href: "/dashboard/icp", done: false },
    { title: "Review your lead sources", href: "/dashboard/discovery", done: false },
    { title: "Launch your first outreach campaign", href: "/dashboard/outreach", done: false },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        description="A quick view of your journey to your first paying customer."
      >
        <Button asChild variant="brand">
          <Link href="/dashboard/product">
            Start setup
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </PageHeader>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => (
          <StatCard key={m.label} {...m} />
        ))}
      </div>

      {/* Widgets */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Tasks To Complete */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tasks to complete</CardTitle>
            <CardDescription>
              Finish these to launch your first campaign.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {tasks.map((task) => (
              <Link
                key={task.href}
                href={task.href}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3 transition-colors hover:border-secondary/40 hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-accent" />
                  <span className="text-sm font-medium">{task.title}</span>
                </div>
                <ArrowRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* New Replies + Referrals */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                New replies
                <Badge variant="muted">0</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Replies from your outreach will appear here.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Referrals</CardTitle>
              <CardDescription>Invite founders, earn rewards.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total referrals</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rewards earned</span>
                <span className="font-medium">$0</span>
              </div>
              <Button asChild variant="link" className="mt-2 h-auto p-0">
                <Link href="/dashboard/referrals">Get your referral link →</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <p className="text-sm font-medium">No activity yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Once you add prospects and send outreach, your activity feed shows here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
