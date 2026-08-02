import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Partners — ClutchD",
  description:
    "Join the ClutchD partnership program. Access fleet management tools, shared infrastructure, and co-branded solutions for mobility partners.",
  openGraph: {
    title: "Partners — ClutchD",
    description:
      "Join the ClutchD partnership program. Access fleet tools, shared infrastructure, and co-branded solutions.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function PartnersPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="Build together. Scale faster.">
            Partnership Program
          </SectionHeading>
          <p className="mt-4 text-lg text-text-secondary">
            Partner with ClutchD to unlock fleet management capabilities,
            shared infrastructure, and co-branded solutions for the mobility
            ecosystem.
          </p>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="Why partner with ClutchD?">
            Value Propositions
          </SectionHeading>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">
                Shared Infrastructure
              </p>
              <p className="mt-2 text-text-primary">
                Leverage ClutchD&apos;s fleet management platform and charging
                network without building from scratch.
              </p>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">
                Co-Branded Solutions
              </p>
              <p className="mt-2 text-text-primary">
                Offer white-labeled fleet tools under your brand with full
                customization and analytics.
              </p>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">
                Revenue Sharing
              </p>
              <p className="mt-2 text-text-primary">
                Earn competitive margins on every transaction processed
                through the ClutchD platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="Three steps to get started.">
            How It Works
          </SectionHeading>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-surface p-6">
              <p className="font-display text-4xl text-primary">1</p>
              <p className="mt-3 text-lg font-medium text-text-primary">
                Apply
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Submit your partnership inquiry through our intake form. Our
                team reviews and responds within two business days.
              </p>
            </div>
            <div className="rounded-lg bg-surface p-6">
              <p className="font-display text-4xl text-primary">2</p>
              <p className="mt-3 text-lg font-medium text-text-primary">
                Integrate
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Onboard your fleet and connect your systems via our APIs and
                dashboard. We handle the setup and configuration.
              </p>
            </div>
            <div className="rounded-lg bg-surface p-6">
              <p className="font-display text-4xl text-primary">3</p>
              <p className="mt-3 text-lg font-medium text-text-primary">
                Grow
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Launch your co-branded solution, track performance in real
                time, and scale with ClutchD&apos;s infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
