import { Users, UserCheck, Gift, CalendarClock, Coins, DollarSign } from "lucide-react";

import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { demoReferrals } from "@/lib/demo-data";
import { ReferralLink } from "./referral-link";

export const metadata = { title: "Referrals" };

const rewards = [
  { icon: CalendarClock, title: "Free Month", desc: "Earn a free month for each founder who subscribes." },
  { icon: Coins, title: "Credits", desc: "Stack account credits toward your plan." },
  { icon: DollarSign, title: "Cash Commission", desc: "Or take a cash payout instead." },
];

export default function ReferralsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Referrals"
        description="Invite other founders and earn rewards when they join."
      />

      <Card>
        <CardHeader>
          <CardTitle>Your referral link</CardTitle>
          <CardDescription>Share it anywhere founders gather.</CardDescription>
        </CardHeader>
        <CardContent>
          <ReferralLink />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total referrals"
          value={String(demoReferrals.totalReferrals)}
          icon={Users}
        />
        <StatCard
          label="Active referrals"
          value={String(demoReferrals.activeReferrals)}
          icon={UserCheck}
          delta="Currently subscribed"
          trend="up"
        />
        <StatCard
          label="Rewards earned"
          value={`$${demoReferrals.rewardsEarned}`}
          icon={Gift}
          trend="up"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {rewards.map((r) => (
          <Card key={r.title}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className="grid size-8 place-items-center rounded-lg bg-secondary/10 text-secondary">
                  <r.icon className="size-4" />
                </span>
                {r.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Referral history</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invitee</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reward</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoReferrals.history.map((row) => (
                <TableRow key={row.email}>
                  <TableCell className="font-medium">{row.email}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        row.status === "active"
                          ? "success"
                          : row.status === "rewarded"
                            ? "brand"
                            : "muted"
                      }
                      className="capitalize"
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {row.reward}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
