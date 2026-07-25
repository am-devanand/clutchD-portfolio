import { HeroSection } from "@/components/sections/HeroSection";
import { LogoCloudSection } from "@/components/sections/LogoCloudSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ValuePropsSection } from "@/components/sections/ValuePropsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { MarketplaceSection } from "@/components/sections/MarketplaceSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FounderStorySection } from "@/components/sections/FounderStorySection";
import { CTASection } from "@/components/sections/CTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClutchD — The Connected Operating System for Automotive Care",
  description:
    "ClutchD connects drivers, mechanics, garages, and fleets on a single platform. Book service, order parts, manage your shop — all in one place.",
  openGraph: {
    title: "ClutchD — The Connected Operating System for Automotive Care",
    description:
      "Book service, order parts, manage your shop — all in one place.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCloudSection />
      <StatsSection />
      <ValuePropsSection />
      <HowItWorksSection />
      <ProductShowcaseSection />
      <MarketplaceSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FounderStorySection />
      <CTASection />
    </>
  );
}
