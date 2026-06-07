const stats = [
  { value: "30–60", label: "Days to first customer" },
  { value: "8", label: "Channels to discover leads" },
  { value: "4", label: "Messages per campaign" },
  { value: "1", label: "Goal: customer #1" },
];

export function StatsBand() {
  return (
    <section className="border-y border-border bg-primary text-primary-foreground">
      <div className="container grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-bold tracking-tight text-gradient-brand sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
