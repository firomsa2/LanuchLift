const steps = [
  {
    day: "Day 1",
    title: "Sign up & add your product",
    description:
      "Tell us your product, pricing, and target market. We build your Product Summary and acquisition plan.",
  },
  {
    day: "Day 2",
    title: "Generate your ICP",
    description:
      "AI defines your ideal customer — who they are, what they struggle with, and what outcome they want.",
  },
  {
    day: "Day 3",
    title: "Find your lead sources",
    description:
      "We surface the exact communities, keywords, and audiences where your customers already gather.",
  },
  {
    day: "Day 4–5",
    title: "Launch your first outreach",
    description:
      "Generate a personalized campaign with follow-ups and start your first conversations.",
  },
  {
    day: "Week 2+",
    title: "Track replies → meetings → customers",
    description:
      "Move prospects through the pipeline. Book meetings. Land your first paying customer.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-muted/40 py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
            Your first 60 days
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A weekly workflow that ends in revenue
          </h2>
        </div>

        <ol className="mx-auto mt-16 max-w-3xl space-y-8">
          {steps.map((step, i) => (
            <li key={step.day} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-2 w-px flex-1 bg-border" />
                )}
              </div>
              <div className="pb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {step.day}
                </span>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
