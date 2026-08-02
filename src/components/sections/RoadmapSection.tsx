"use client";

import Link from "next/link";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { roadmap } from "@/data/roadmap";
import type { RoadmapPhase, RoadmapFeature } from "@/data/roadmap";

/* ─── Status badge helpers ─── */

const phaseStyles: Record<
  RoadmapPhase["status"],
  { label: string; ring: string; bg: string; text: string }
> = {
  launched: {
    label: "Launched",
    ring: "ring-emerald-500/30",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
  },
  "in-progress": {
    label: "In Progress",
    ring: "ring-amber-500/30",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
  },
  upcoming: {
    label: "Upcoming",
    ring: "ring-slate-200",
    bg: "bg-slate-50",
    text: "text-slate-400",
  },
};

const featureStyles: Record<RoadmapFeature["status"], { label: string; dot: string }> = {
  shipped: { label: "Shipped", dot: "bg-emerald-500" },
  building: { label: "Building", dot: "bg-amber-500" },
  exploring: { label: "Exploring", dot: "bg-slate-400" },
};

/* ─── Sub-components ─── */

function PhaseBadge({ status }: { status: RoadmapPhase["status"] }) {
  const s = phaseStyles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${s.bg} ${s.text} ${s.ring}`}
    >
      <span className={`size-1.5 rounded-full ${s.text.replace("text-", "bg-")}`} />
      {s.label}
    </span>
  );
}

function FeatureItem({ feature }: { feature: RoadmapFeature }) {
  const s = featureStyles[feature.status];
  return (
    <div className="flex items-start gap-3 rounded-md p-2 transition-colors hover:bg-slate-50">
      <span className={`mt-1.5 size-2 shrink-0 rounded-full ${s.dot}`} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-slate-900">{feature.name}</span>
          <span className="shrink-0 text-xs text-text-muted">{s.label}</span>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

/* ─── Main section ─── */

export function RoadmapSection() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:py-32">
      <div className="relative mx-auto max-w-[1200px]">
        <StaggerReveal>
          <StaggerItem>
            <SectionHeading subtitle="What we've shipped, what we're building, and what's next.">
              Our Roadmap
            </SectionHeading>
          </StaggerItem>
        </StaggerReveal>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-[31px] top-0 h-full w-px bg-slate-200" />

          <StaggerReveal stagger={0.2} distance={40}>
            <div className="relative space-y-12 md:space-y-16">
              {roadmap.map((phase) => (
                <StaggerItem key={phase.id}>
                  <div className="relative pl-12 sm:pl-[62px]">
                    {/* Timeline dot on the line */}
                    <div className="absolute left-[31px] top-[31px] z-10 size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-primary bg-white" />

                    <GlassCard className="p-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                          {phase.name}
                        </h3>
                        <PhaseBadge status={phase.status} />
                      </div>
                      <p className="mt-1 text-xs text-text-muted">{phase.timeline}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {phase.description}
                      </p>

                      {phase.features.length > 0 && (
                        <div className="mt-4 space-y-1 border-t border-border-subtle pt-4">
                          {phase.features.map((f) => (
                            <FeatureItem key={f.name} feature={f} />
                          ))}
                        </div>
                      )}
                    </GlassCard>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerReveal>
        </div>

        {/* Bottom link */}
        <StaggerReveal>
          <StaggerItem>
            <div className="mt-16 text-center">
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
              >
                View full roadmap &rarr;
              </Link>
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
