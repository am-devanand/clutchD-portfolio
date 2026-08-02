import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TechFeatureCard } from "@/components/ui/TechFeatureCard";
import { CTASection } from "@/components/sections/CTASection";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "EV Ecosystems — ClutchD",
  description:
    "Integrate EV charging and fleet energy management into a single platform. Monitor charging sessions, optimize energy costs, and coordinate fleet operations with ClutchD.",
  openGraph: {
    title: "EV Ecosystems — ClutchD",
    description:
      "Integrate EV charging and fleet energy management into a single platform. Monitor charging sessions and optimize energy costs.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function EvEcosystemsPage() {
  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading subtitle="Charge smarter. Manage faster. Integrate seamlessly.">
              EV Ecosystems
            </SectionHeading>
            <p className="mt-4 text-lg text-text-secondary">
              Unify EV charging infrastructure, fleet energy management, and
              operational analytics in one platform. From depot charging to
              route-level energy optimization — ClutchD gives fleet operators
              full visibility and control.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* FEATURES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Built for electrified fleets.">
              Core Capabilities
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <TechFeatureCard
                icon="charging"
                title="Charging Integration"
                description="Connect to public and depot charging networks. Monitor session status, energy delivered, and cost per kWh in real time across every vehicle in your fleet."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <TechFeatureCard
                icon="energy"
                title="Energy Management"
                description="Optimize charging schedules based on tariff windows, grid load, and route priorities. Reduce energy costs while keeping vehicles ready for dispatch."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <TechFeatureCard
                icon="analytics"
                title="Fleet Analytics"
                description="Track energy consumption per vehicle, per route, and per depot. Identify inefficiencies, forecast demand, and report on sustainability metrics."
              />
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Measurable impact from day one.">
              EV Fleet at a Glance
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  30%
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Average energy cost reduction
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Smart scheduling and tariff-aware charging cut fleet energy
                  spend significantly.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  99.5%
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Charging session uptime
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Real-time monitoring and proactive alerts keep charging
                  infrastructure operational.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  10K+
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Charging sessions tracked monthly
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Every session is logged, attributed, and available for
                  reporting and analysis.
                </p>
              </GlassCard>
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
