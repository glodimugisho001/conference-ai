"use server";

import { prisma } from "@/lib/prisma";
import { Talk, Speaker } from "@prisma/client";

export type TalkWithSpeakers = Talk & { speakers: Speaker[] };

export async function getTalks(query?: string): Promise<TalkWithSpeakers[]> {
  try {
    const talks = await prisma.talk.findMany({
      where: query
        ? {
            OR: [
              { title: { contains: query, mode: "insensitive" } },
              { category: { contains: query, mode: "insensitive" } },
              {
                speakers: {
                  some: {
                    name: { contains: query, mode: "insensitive" },
                  },
                },
              },
            ],
          }
        : undefined,
      include: {
        speakers: true,
      },
      orderBy: {
        startTime: "asc",
      },
    });
    return talks;
  } catch (error) {
    console.error("Failed to fetch talks:", error);
    return [];
  }
}

export async function getSpeakers(): Promise<Speaker[]> {
    try {
        return await prisma.speaker.findMany();
    } catch (error) {
        console.error("Failed to fetch speakers", error);
        return [];
    }
}
