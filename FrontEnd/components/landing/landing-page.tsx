"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { LandingNav } from "./landing-nav";
import {
  Faq,
  Hero,
  LandingFooter,
  Roles,
  Services,
  Steps,
} from "./landing-content";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export function LandingPage() {
  return (
    <div
      id="top"
      style={{ fontFamily: plusJakartaSans.style.fontFamily }}
      className="min-h-screen bg-[#f5faf8] text-[#0b2b27] antialiased"
    >
      <LandingNav />
      <main>
        <Hero />
        <Services />
        <Roles />
        <Steps />
        <Faq />
      </main>
      <LandingFooter />
    </div>
  );
}
