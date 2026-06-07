import { Check } from "lucide-react";

const audiences = [
  "SaaS founders",
  "AI startup founders",
  "Indie hackers",
  "Agency owners",
  "Freelancers",
  "Consultants",
  "Solopreneurs",
];

const problems = [
  "Product is built",
  "Website is live",
  "But… no customers, no leads, no sales process",
];

export function Audience() {
  return (
    <section className="container py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
            Who it&apos;s for
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for founders who just shipped
          </h2>
          <p className="mt-4 text-muted-foreground">
            If you launched and the silence is deafening, you&apos;re exactly who
            we built LaunchLift for.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {audiences.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-secondary/10 text-secondary">
                  <Check className="size-3" />
                </span>
                <span className="text-sm font-medium">{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-muted/40 p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            The common problem
          </p>
          <div className="mt-6 space-y-4">
            {problems.map((p, i) => (
              <div
                key={p}
                className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-sm font-medium">{p}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            LaunchLift turns that silence into your first paying customer.
          </p>
        </div>
      </div>
    </section>
  );
}
