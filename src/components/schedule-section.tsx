"use client";

import { useState, useMemo } from "react";
import { TalkWithSpeakers } from "@/app/actions";
import { TalkCardSchedule } from "@/components/talk-card-schedule";
import { LunchBreakCard } from "@/components/lunch-break-card";
import { cn } from "@/lib/utils";

interface ScheduleSectionProps {
  talks: TalkWithSpeakers[];
}

export function ScheduleSection({ talks }: ScheduleSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  // Unique categories from all talks
  const categories = useMemo(() => {
    const cats = Array.from(new Set(talks.map((t) => t.category))).sort();
    return ["All", ...cats];
  }, [talks]);

  // Detect lunch break from the FULL talk list (position is fixed regardless of filter)
  const lunchBreakData = useMemo(() => {
    for (let i = 0; i < talks.length - 1; i++) {
      const currentEnd = new Date(talks[i].endTime);
      const nextStart = new Date(talks[i + 1].startTime);
      const gapMinutes =
        (nextStart.getTime() - currentEnd.getTime()) / (1000 * 60);

      if (
        gapMinutes >= 30 &&
        currentEnd.getHours() >= 11 &&
        currentEnd.getHours() <= 14
      ) {
        return {
          lunchStart: currentEnd,
          lunchEnd: nextStart,
          morningIds: new Set(talks.slice(0, i + 1).map((t) => t.id)),
          afternoonIds: new Set(talks.slice(i + 1).map((t) => t.id)),
        };
      }
    }
    return null;
  }, [talks]);

  // Talks filtered by active category
  const filteredTalks = useMemo(() => {
    return activeCategory === "All"
      ? talks
      : talks.filter((t) => t.category === activeCategory);
  }, [talks, activeCategory]);

  // Split filtered talks into morning / afternoon (preserving lunch position)
  const { morningTalks, afternoonTalks, showLunchBreak } = useMemo(() => {
    if (!lunchBreakData) {
      return {
        morningTalks: filteredTalks,
        afternoonTalks: [] as TalkWithSpeakers[],
        showLunchBreak: false,
      };
    }
    return {
      morningTalks: filteredTalks.filter((t) =>
        lunchBreakData.morningIds.has(t.id)
      ),
      afternoonTalks: filteredTalks.filter((t) =>
        lunchBreakData.afternoonIds.has(t.id)
      ),
      // Only show lunch break when browsing all sessions
      showLunchBreak: activeCategory === "All",
    };
  }, [filteredTalks, lunchBreakData, activeCategory]);

  // Derive event date from first talk
  const eventDate = useMemo(() => {
    if (!talks[0]) return "";
    return new Date(talks[0].startTime).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    });
  }, [talks]);

  const isEmpty = filteredTalks.length === 0;

  return (
    <section id="schedule" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
              Event Schedule
            </h2>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              Plan your day with our curated technical tracks.
            </p>
          </div>

          {/* Filter tabs + date */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {cat === "All" ? "All Sessions" : cat}
              </button>
            ))}
            {eventDate && (
              <span className="hidden lg:inline text-sm font-semibold text-primary ml-2">
                {eventDate}
              </span>
            )}
          </div>
        </div>

        {/* Empty state */}
        {isEmpty && (
          <div className="flex items-center justify-center py-20 rounded-2xl bg-muted/30 border border-border">
            <p className="text-muted-foreground text-sm">
              No sessions found for this category.
            </p>
          </div>
        )}

        {/* Schedule grid */}
        {!isEmpty && (
          <div className="flex flex-col gap-6">
            {/* Morning talks (or all when no lunch break) */}
            {morningTalks.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {morningTalks.map((talk) => (
                  <TalkCardSchedule key={talk.id} talk={talk} />
                ))}
              </div>
            )}

            {/* Lunch break */}
            {showLunchBreak && lunchBreakData && (
              <LunchBreakCard
                startTime={lunchBreakData.lunchStart}
                endTime={lunchBreakData.lunchEnd}
              />
            )}

            {/* Afternoon talks */}
            {afternoonTalks.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {afternoonTalks.map((talk) => (
                  <TalkCardSchedule key={talk.id} talk={talk} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
