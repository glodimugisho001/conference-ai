import Link from "next/link";
import { Suspense } from "react";
import { Box, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search-bar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 flex h-14 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Box className="w-7 h-7 text-primary" strokeWidth={1.5} />
          <span className="text-lg font-bold tracking-tight text-foreground">
            Dev Day
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href="/#schedule"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Schedule
          </Link>
          <Link
            href="/#speakers"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Speakers
          </Link>
          <Link
            href="/venue"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Venue
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Search — desktop only */}
          <div className="hidden md:block">
            <Suspense
              fallback={
                <div className="w-44 h-8 rounded-lg bg-muted/60 animate-pulse" />
              }
            >
              <SearchBar />
            </Suspense>
          </div>

          {/* Login button */}
          <Button
            size="sm"
            className="rounded-lg px-4 shadow-[0_4px_6px_rgba(135,67,244,0.20),0_10px_15px_rgba(135,67,244,0.20)]"
          >
            Login
          </Button>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
