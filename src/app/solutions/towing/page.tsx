import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TechFeatureCard } from "@/components/ui/TechFeatureCard";
import { CTASection } from "@/components/sections/CTASection";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Roadside Assistance — ClutchD",
  description:
    "Coordinate roadside assistance dispatch, tow truck fleet operations, and incident response with real-time visibility. ClutchD connects callers to the nearest available tow operator.",
  openGraph: {
    title: "Roadside Assistance — ClutchD",
    description:
      "Coordinate roadside assistance dispatch, tow truck fleet operations, and incident response with real-time visibility.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function TowingPage() {
  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading subtitle="Dispatch faster. Coordinate smarter. Respond better.">
              Roadside Assistance
            </SectionHeading>
            <p className="mt-4 text-lg text-text-secondary">
              Match stranded motorists with the nearest available tow operator.
              Coordinate fleet dispatch, track incident response in real time,
              and streamline post-incident reporting — all from one platform.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* FEATURES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="End-to-end roadside assistance operations.">
              How It Works
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <TechFeatureCard
                icon="dispatch"
                title="Intelligent Dispatch"
                description="Automatically match incoming assistance requests with the nearest available tow truck based on location, capability, and current workload."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <TechFeatureCard
                icon="fleet"
                title="Fleet Coordination"
                description="Manage your entire tow truck fleet from a single dashboard. Assign jobs, reroute units, and balance coverage across service zones in real time."
              />
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <TechFeatureCard
                icon="response"
                title="Incident Response"
                description="Track every incident from dispatch to completion. Capture timestamps, GPS breadcrumbs, and service notes for compliance, billing, and continuous improvement."
              />
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Operational metrics that matter.">
              Response Performance
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <StaggerReveal delay={0}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  &lt;15 min
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Average dispatch time
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Intelligent matching ensures the closest available operator is
                  dispatched within minutes of a request.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.08}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  98%
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  First-responder arrival rate
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Real-time fleet visibility and proactive rerouting keep
                  arrival promises on track.
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.16}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  5K+
                </p>
                <p className="mt-2 text-sm font-medium text-text-primary">
                  Incidents resolved monthly
                </p>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  Every dispatch is tracked, measured, and available for
                  performance reporting and SLA compliance.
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
