import {
  Target,
  Compass,
  Send,
  Users,
  KanbanSquare,
  Gift,
} from "lucide-react";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "ICP Builder",
    description:
      "AI turns your product into a sharp Ideal Customer Profile — personas, job titles, company sizes, pain points, and desired outcomes.",
  },
  {
    icon: Compass,
    title: "Customer Discovery",
    description:
      "See exactly where your customers already are: LinkedIn titles, Reddit & Discord communities, Twitter/X keywords, Slack groups, and Product Hunt audiences.",
  },
  {
    icon: Send,
    title: "Outreach Generator",
    description:
      "Generate cold email, LinkedIn, Twitter DM, and community campaigns — complete with personalized first message and three follow-ups.",
  },
  {
    icon: Users,
    title: "Lead Management",
    description:
      "Store every prospect with company, role, source, and status. Search, filter, tag, and add notes in one place.",
  },
  {
    icon: KanbanSquare,
    title: "CRM Pipeline",
    description:
      "Drag prospects across a visual pipeline — from New Lead to Contacted to Meeting to Paying Customer.",
  },
  {
    icon: Gift,
    title: "Referrals",
    description:
      "Invite other founders and earn free months, credits, or cash. Track referrals and rewards from your dashboard.",
  },
];

export function Features() {
  return (
    <section id="features" className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Everything to land customer #1
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          One operating system for your first sales
        </h2>
        <p className="mt-4 text-muted-foreground">
          Define who to sell to, find them, reach out, and track every
          conversation until they pay.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="group transition-all hover:-translate-y-1 hover:border-secondary/40 hover:shadow-md"
          >
            <CardHeader>
              <div className="mb-3 grid size-11 place-items-center rounded-lg bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                <feature.icon className="size-5" />
              </div>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription className="leading-relaxed">
                {feature.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
