import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { roadmap } from "@/data/roadmap";

export const metadata: Metadata = {
  title: "Roadmap — ClutchD",
  description:
    "See where ClutchD is going. Our public roadmap shows what we've shipped, what we're building, and what's next for the platform.",
  openGraph: {
    title: "Roadmap — ClutchD",
    description:
      "See where ClutchD is going. Our public roadmap shows what we've shipped, what we're building, and what's next.",
    siteName: "ClutchD",
    type: "website",
  },
};

function StatusBadge({ status }: { status: "shipped" | "building" | "exploring" }) {
  const styles = {
    shipped: "bg-slate-500/10 text-slate-500 border-slate-500/30",
    building: "bg-primary/10 text-primary border-primary/30",
    exploring: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  };

  const labels = {
    shipped: "✓ Shipped",
    building: "◐ Building",
    exploring: "○ Exploring",
  };

  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export default function RoadmapPage() {
  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <nav className="flex items-center gap-1 text-sm text-text-muted">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Roadmap</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Public Roadmap
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              A transparent look at where ClutchD is going. We ship fast, but we
              build for the long term.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* PHASES */}
      {roadmap.map((phase, phaseIndex) => (
        <section
          key={phase.id}
          className={`px-6 py-24 ${
            phaseIndex % 2 === 0 ? "bg-surface" : "bg-background"
          }`}
        >
          <div className="mx-auto max-w-[1200px]">
            <StaggerReveal>
              <div className="relative mb-16">
                {/* Phase marker */}
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                      phase.status === "launched"
                        ? "border-primary bg-primary/20"
                        : phase.status === "in-progress"
                        ? "border-primary/60 bg-primary/10"
                        : "border-border-default bg-surface"
                    }`}
                  >
                    {phase.status === "launched" ? (
                      <svg className="h-5 w-5 text-primary" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M4 8L7 11L12 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <span
                        className={`font-display text-lg ${
                          phase.status === "in-progress"
                            ? "text-primary"
                            : "text-text-muted"
                        }`}
                      >
                        {String(phaseIndex + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                      {phase.timeline}
                    </p>
                    <h2 className="font-display text-3xl italic text-text-primary">
                      Phase {phaseIndex + 1}: {phase.name}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 ml-16 max-w-2xl text-sm text-text-secondary">
                  {phase.description}
                </p>
              </div>
            </StaggerReveal>

            {/* Feature cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {phase.features.map((feature, i) => (
                <StaggerReveal key={feature.name} delay={i * 0.08}>
                  <GlassCard
                    hover
                    className={`p-6 ${
                      feature.status === "exploring"
                        ? "border-dashed border-border-default"
                        : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-display text-lg text-text-primary">
                          {feature.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                          {feature.description}
                        </p>
                      </div>
                      <StatusBadge status={feature.status} />
                    </div>

                    {feature.votes && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-text-muted">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M8 3L8 13M8 3L4 7M8 3L12 7"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{feature.votes.toLocaleString()} votes</span>
                      </div>
                    )}
                  </GlassCard>
                </StaggerReveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <StaggerReveal>
        <section className="bg-background px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Have a feature request?
            </h2>
            <p className="mt-3 text-text-secondary">
              We love hearing from our community. Share your ideas and vote on
              what we build next.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/customers"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Get Started
              </a>
              <a
                href="mailto:feedback@clutchd.com"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                Send Feedback
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
