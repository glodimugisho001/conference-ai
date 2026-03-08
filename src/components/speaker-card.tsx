import { Speaker } from "@prisma/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Linkedin } from "lucide-react";
import Link from "next/link";

interface SpeakerCardProps {
  speaker: Speaker;
}

export function SpeakerCard({ speaker }: SpeakerCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={speaker.imageUrl || ""} alt={speaker.name} />
          <AvatarFallback>{speaker.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <CardTitle className="text-lg">{speaker.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{speaker.role}</p>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{speaker.bio}</p>
        {speaker.linkedinUrl && (
          <Link
            href={speaker.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-600 hover:underline text-sm"
          >
            <Linkedin className="w-4 h-4 mr-1" />
            LinkedIn Profile
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
