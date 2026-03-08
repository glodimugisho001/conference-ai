import Image from "next/image";
import Link from "next/link";
import { CircleCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Hands-on workshops with Google engineers",
  "Exclusive preview of upcoming Cloud features",
  "Network with over 1,000 cloud developers",
];

export function VenueCtaSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left column — venue image with overlay card */}
          <div
            className="relative w-full lg:w-[45%] rounded-2xl overflow-hidden shrink-0"
            style={{
              boxShadow: "0px 25px 50px rgba(0,0,0,0.25)",
            }}
          >
            {/* SF city image */}
            <div className="relative h-72 sm:h-96 lg:h-[500px] w-full">
              <Image
                src="/images/san-francisco.png"
                alt="San Francisco Bay Area skyline"
                fill
                className="object-cover"
              />
            </div>

            {/* Frosted venue card — overlaid at bottom */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl border border-primary/20 p-5">
              <h3 className="text-base font-bold text-foreground">
                Moscone Center West
              </h3>
              <p className="text-sm text-[#475569] mt-0.5">
                800 Howard St, San Francisco, CA 94103
              </p>
              <Link
                href="https://maps.google.com/?q=Moscone+Center+West"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-primary hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </Link>
            </div>
          </div>

          {/* Right column — about + checklist + CTA */}
          <div className="flex-1 flex flex-col gap-8">
            {/* About text + checklist */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight">
                  Experience the future of cloud computing.
                </h2>
                <p className="text-base md:text-lg text-[#475569] leading-relaxed">
                  Google Cloud Dev Day is more than just a conference. It&apos;s
                  where the brightest minds in infrastructure and application
                  development meet to solve real-world problems.
                </p>
              </div>

              {/* Benefits checklist */}
              <ul className="flex flex-col gap-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CircleCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-base text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA box */}
            <div className="rounded-2xl border border-primary/10 bg-primary/5 p-6 flex flex-col gap-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Ready to secure your spot?
                </h3>
                <p className="text-base text-[#475569] mt-1">
                  Early bird pricing ends on August 31st. Don&apos;t miss out.
                </p>
              </div>
              <Button className="w-full h-14 text-base font-bold rounded-xl shadow-[0_4px_6px_rgba(135,67,244,0.25),0_10px_15px_rgba(135,67,244,0.25)]">
                Register Now &ndash; $199
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
