import { Utensils } from "lucide-react";

interface LunchBreakCardProps {
  startTime: Date;
  endTime: Date;
}

export function LunchBreakCard({ startTime, endTime }: LunchBreakCardProps) {
  const start = startTime.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const end = endTime.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const durationMinutes = Math.round(
    (endTime.getTime() - startTime.getTime()) / (1000 * 60)
  );

  return (
    <div className="flex items-center gap-5 p-5 md:p-6 rounded-2xl border border-dashed border-primary/30 bg-primary/5">
      {/* Utensils icon */}
      <div className="shrink-0 hidden sm:flex w-8 h-8 items-center justify-center">
        <Utensils className="w-6 h-6 text-primary" />
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-primary mb-0.5">
          Lunch &amp; Networking
        </p>
        <p className="text-lg md:text-xl font-bold text-foreground">
          {start} &ndash; {end}
        </p>
        <p className="text-sm text-muted-foreground mt-1 hidden md:block">
          Catered lunch in the main hall. Visit partner booths and network with
          fellow devs.
        </p>
      </div>

      {/* Duration badge */}
      <div className="shrink-0">
        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold whitespace-nowrap">
          {durationMinutes} Minutes
        </span>
      </div>
    </div>
  );
}
