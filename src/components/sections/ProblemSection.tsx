"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

const painPoints = [
  {
    initial: "D",
    title: "For Drivers",
    description:
      "Finding a trusted mechanic is a gamble. No pricing transparency. No ETA guarantees. No way to know if you\u2019re being overcharged.",
  },
  {
    initial: "M",
    title: "For Mechanics",
    description:
      "Good work doesn\u2019t guarantee good business. No reputation system. No reliable flow of customers. Payment collection is a constant headache.",
  },
  {
    initial: "F",
    title: "For Fleets & Garages",
    description:
      "Whiteboards and WhatsApp aren\u2019t enough. No unified view of operations. Inventory management is manual. Profitability is guesswork.",
  },
] as const;

export function ProblemSection() {
  return (
    <section className="bg-slate-50 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading subtitle="Car trouble shouldn\u2019t mean downtime. The automotive service industry is fragmented, opaque, and stressful for everyone involved.">
          The Problem
        </SectionHeading>

        <StaggerReveal stagger={0.12} className="mt-12">
          <div className="grid gap-6 md:grid-cols-3">
            {painPoints.map((point) => (
              <StaggerItem key={point.title}>
                <GlassCard hover className="flex h-full flex-col p-8">
                  {/* Icon area */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                    <span className="text-lg font-semibold text-primary">
                      {point.initial}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {point.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                    {point.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
