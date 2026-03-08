import { Talk, Speaker } from "@prisma/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, MapPin } from "lucide-react";

interface TalkCardProps {
  talk: Talk & { speakers: Speaker[] };
}

export function TalkCard({ talk }: TalkCardProps) {
  const startTime = new Date(talk.startTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const endTime = new Date(talk.endTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary">{talk.category}</Badge>
          <div className="flex items-center text-muted-foreground text-sm">
            <Clock className="w-4 h-4 mr-1" />
            {startTime} - {endTime}
          </div>
        </div>
        <CardTitle className="text-xl line-clamp-2">{talk.title}</CardTitle>
        {talk.location && (
            <div className="flex items-center text-xs text-muted-foreground mt-1">
                <MapPin className="w-3 h-3 mr-1" />
                {talk.location}
            </div>
        )}
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="line-clamp-3">
          {talk.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2 border-t pt-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Speakers
        </p>
        <div className="flex flex-wrap gap-2">
          {talk.speakers.map((speaker) => (
            <div key={speaker.id} className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={speaker.imageUrl || ""} />
                <AvatarFallback className="text-[10px]">
                  {speaker.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{speaker.name}</span>
            </div>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
