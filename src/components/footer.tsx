import Link from "next/link";
import { Twitter, Linkedin, Github, Box } from "lucide-react";

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Code of Conduct", href: "/conduct" },
  { label: "FAQ", href: "/faq" },
];

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background">
      {/* Desktop footer */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between gap-6">
          {/* Left: logo + name */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Box className="w-4 h-4 text-primary" strokeWidth={1.5} />
            <span className="text-sm font-medium">Google Cloud Dev Day 2026</span>
          </div>

          {/* Center: social icons */}
          <div className="flex items-center gap-5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          {/* Right: copyright */}
          <p className="text-xs text-muted-foreground">
            © 2026 Google Cloud Dev Day. All rights reserved.
          </p>
        </div>
      </div>

      {/* Mobile footer */}
      <div className="md:hidden py-10 px-6 flex flex-col items-center gap-6">
        {/* Social icons */}
        <div className="flex items-center gap-6">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </Link>
          ))}
        </div>

        {/* Links */}
        <nav className="flex flex-col items-center gap-3">
          {footerLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm text-[#475569] hover:text-foreground transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-[10px] font-normal uppercase tracking-widest text-muted-foreground text-center">
          © 2026 Google Cloud Dev Day
        </p>
      </div>
    </footer>
  );
}
