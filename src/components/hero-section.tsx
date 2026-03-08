import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative bg-background overflow-hidden">
      {/* Radial gradient — top-right purple glow (from design) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(131.14% 154.57% at 100% 0%, rgba(135,67,244,0.10) 0%, rgba(135,67,244,0) 50%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 pt-16 pb-0 flex flex-col items-center text-center">
        {/* Badge pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
          Google Cloud Technical Conference
        </div>

        {/* Hero heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[72px] font-black tracking-[-3.6px] leading-none mb-6">
          <span className="text-foreground">Google Cloud </span>
          <span className="text-primary">Dev Day</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-[#475569] max-w-2xl leading-relaxed mb-4">
          Join cloud experts and developers for a deep dive into the latest in
          AI, Serverless, and DevOps.
        </p>

        {/* Date & location */}
        <p className="text-lg md:text-xl font-semibold text-foreground mb-10">
          October 24, 2026 &bull; San Francisco, CA
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button
            className="rounded-xl px-8 h-[62px] text-lg font-bold shadow-[0_8px_10px_rgba(135,67,244,0.25),0_20px_25px_rgba(135,67,244,0.25)]"
          >
            Register Now
          </Button>
          <Link
            href="/#schedule"
            className="text-lg font-bold text-foreground hover:text-primary transition-colors px-2"
          >
            View Schedule
          </Link>
        </div>

        {/* Conference audience image */}
        <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative h-56 sm:h-72 md:h-80 lg:h-[400px] w-full">
            <Image
              src="/images/conference-audience.png"
              alt="Audience at Google Cloud Dev Day"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
