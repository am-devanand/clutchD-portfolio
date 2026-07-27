import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { DriverExperienceSection } from "@/components/sections/DriverExperienceSection";
import { MechanicExperienceSection } from "@/components/sections/MechanicExperienceSection";
import { GarageExperienceSection } from "@/components/sections/GarageExperienceSection";
import { FleetExperienceSection } from "@/components/sections/FleetExperienceSection";
import { MarketplaceSection } from "@/components/sections/MarketplaceSection";
import { AIFeaturesSection } from "@/components/sections/AIFeaturesSection";
import { DashboardShowcaseSection } from "@/components/sections/DashboardShowcaseSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { SecurityTrustSection } from "@/components/sections/SecurityTrustSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { CompanySection } from "@/components/sections/CompanySection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="border-t border-slate-100" />
      <ProblemSection />
      <div className="border-t border-slate-100" />
      <EcosystemSection />
      <div className="border-t border-slate-100" />
      <DriverExperienceSection />
      <div className="border-t border-slate-100" />
      <MechanicExperienceSection />
      <div className="border-t border-slate-100" />
      <GarageExperienceSection />
      <div className="border-t border-slate-100" />
      <FleetExperienceSection />
      <div className="border-t border-slate-100" />
      <MarketplaceSection />
      <div className="border-t border-slate-100" />
      <AIFeaturesSection />
      <div className="border-t border-slate-100" />
      <DashboardShowcaseSection />
      <div className="border-t border-slate-100" />
      <TechnologySection />
      <div className="border-t border-slate-100" />
      <SecurityTrustSection />
      <div className="border-t border-slate-100" />
      <TestimonialsSection />
      <div className="border-t border-slate-100" />
      <RoadmapSection />
      <div className="border-t border-slate-100" />
      <CompanySection />
      <div className="border-t border-slate-100" />
      <CTASection />
    </>
  );
}
