const steps = [
  {
    day: "Step 1",
    title: "Sign up & submit your product",
    description:
      "Fill out a short form about your product, your goal, and your budget. Takes two minutes.",
  },
  {
    day: "Step 2",
    title: "We draft your plan",
    description:
      "The moment you submit, your step-by-step customer-acquisition plan is drafted and our team is notified.",
  },
  {
    day: "Step 3",
    title: "Our team executes",
    description:
      "We define your ICP, find where your customers gather, and run the outreach — so you don't have to.",
  },
  {
    day: "Step 4",
    title: "You track every step",
    description:
      "Watch progress live from your dashboard — what's done, what's in progress, and what's next.",
  },
  {
    day: "30–60 days",
    title: "Land customer #1",
    description:
      "Replies turn into meetings, meetings turn into your first paying customer.",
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
