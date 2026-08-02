import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TechFeatureCard } from "@/components/ui/TechFeatureCard";
import { CTASection } from "@/components/sections/CTASection";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Insurance Telematics — ClutchD",
  description:
    "Leverage telematics data for usage-based premiums, automated claims exchange, and risk modeling. ClutchD connects fleet insurers with real-time driving and vehicle data.",
  openGraph: {
    title: "Insurance Telematics — ClutchD",
    description:
      "Leverage telematics data for usage-based premiums, automated claims exchange, and risk modeling for fleet insurers.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function InsurancePage() {
  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading subtitle="Data-driven underwriting. Faster claims. Lower risk.">
              Insurance Telematics
            </SectionHeading>
            <p className="mt-4 text-lg text-text-secondary">
              Connect to fleet telematics streams and transform raw driving
              data into actionable underwriting signals, automated claims
              workflows, and real-time risk assessments — all from a single
              integration.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* FEATURES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Everything insurers need to modernize fleet coverage.">
              Platform Capabilities
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <TechFeatureCard
                icon="telemetry"
                title="Telematics Data Exchange"
                description="Ingest real-time driving behavior, vehicle diagnostics, and route data from ClutchD-connected fleets. Standardized APIs map directly to your underwriting and risk models."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <TechFeatureCard
                icon="premium"
                title="Usage-Based Premiums"
                description="Price policies based on actual driving patterns — mileage, harsh braking, idle time, and route risk. Adjust premiums dynamically as driver behavior changes."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <TechFeatureCard
                icon="claims"
                title="Claims Data Exchange"
                description="Automate claims intake with structured incident data from ClutchD. Reduce adjustment time with pre-verified trip logs, vehicle status, and driver records."
              />
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Proven outcomes for fleet insurance partners.">
              Impact by the Numbers
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  45%
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Faster claims processing
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Automated data exchange eliminates manual verification steps
                  and accelerates settlement.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  20%
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Reduction in claim frequency
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Usage-based pricing incentivizes safer driving and lower
                  incident rates across insured fleets.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  1M+
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Telematics events processed monthly
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Driving behavior, vehicle diagnostics, and route data
                  streamed continuously from connected fleets.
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
