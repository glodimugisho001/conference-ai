import { getTalks } from "./actions";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { ScheduleSection } from "@/components/schedule-section";
import { VenueCtaSection } from "@/components/venue-cta-section";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q: query } = await searchParams;
  const talks = await getTalks(query);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatsSection />
      <ScheduleSection talks={talks} />
      <VenueCtaSection />
    </div>
  );
}
