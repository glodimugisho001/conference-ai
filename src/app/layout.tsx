import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BottomNav } from "@/components/bottom-nav";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Google Cloud Dev Day",
  description:
    "Join cloud experts and developers for a deep dive into the latest in AI, Serverless, and DevOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} pb-16 md:pb-0`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
