const stats = [
  { value: "8+", label: "Tech Talks" },
  { value: "12", label: "Experts" },
  { value: "500+", label: "Attendees" },
];

export function StatsSection() {
  return (
    <section className="bg-background py-6 md:py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 gap-3">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="bg-card rounded-xl border border-primary/10 p-4 flex flex-col items-center text-center gap-1"
            >
              <span className="text-xl md:text-2xl font-bold text-primary leading-none">
                {value}
              </span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
