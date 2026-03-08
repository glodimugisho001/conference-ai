import { TalkWithSpeakers } from "@/app/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TalkCardScheduleProps {
  talk: TalkWithSpeakers;
}

export function TalkCardSchedule({ talk }: TalkCardScheduleProps) {
  const startTime = new Date(talk.startTime).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const endTime = new Date(talk.endTime).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const speaker = talk.speakers[0];

  return (
    <div className="bg-card rounded-xl border border-border shadow-xs hover:shadow-sm transition-shadow flex flex-col h-full p-4 gap-3">
      {/* Time */}
      <p className="text-[11px] font-bold uppercase tracking-[0.6px] text-primary">
        {startTime} &ndash; {endTime}
      </p>

      {/* Title */}
      <h3 className="text-base md:text-[18px] font-bold text-foreground leading-snug line-clamp-2">
        {talk.title}
      </h3>

      {/* Description — hidden on mobile to keep compact */}
      {talk.description && (
        <p className="hidden md:block text-sm text-[#475569] leading-5 line-clamp-4 flex-1">
          {talk.description}
        </p>
      )}

      {/* Speaker + category */}
      {speaker && (
        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarImage
                src={speaker.imageUrl || ""}
                alt={speaker.name}
              />
              <AvatarFallback className="text-[11px]">
                {speaker.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-foreground truncate">
              {speaker.name}
            </span>
          </div>
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            {talk.category}
          </span>
        </div>
      )}

      {/* Fallback when no speaker */}
      {!speaker && (
        <div className="flex justify-end mt-auto pt-1">
          <span className="text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            {talk.category}
          </span>
        </div>
      )}
    </div>
  );
}
