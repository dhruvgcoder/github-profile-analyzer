"use client";

import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <footer className="py-8 text-center text-sm text-muted-foreground border-t">
        <p>GitProfile Analyzer &mdash; Built with Next.js</p>
      </footer>
    </>
  );
}
