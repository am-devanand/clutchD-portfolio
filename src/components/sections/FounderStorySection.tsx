"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DashboardIcons } from "@/components/svg/DashboardIcons";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { founderStory } from "@/data/founder-story";

export function FounderStorySection() {
  const { headline, short, values } = founderStory;

  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <StaggerReveal>
          <StaggerItem>
            <SectionHeading align="left" subtitle="A broken car should not mean a broken day.">
              Why we built ClutchD
            </SectionHeading>
          </StaggerItem>
        </StaggerReveal>

        <div className="mt-16 grid gap-12 md:grid-cols-5 md:gap-16">
          {/* Left column — values list */}
          <StaggerReveal
            direction="left"
            distance={20}
            className="md:col-span-2"
          >
            <div className="space-y-2 md:sticky md:top-32 md:self-start">
              <h3 className="mb-6 font-display text-4xl italic leading-tight text-text-primary">
                {headline}
              </h3>

              <div className="space-y-3">
                {values.map((value, index) => (
                  <StaggerItem key={value.title}>
                    <div className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-surface/50">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/30 text-sm font-medium text-primary">
                        {index + 1}
                      </span>
                      <span className="text-base font-medium text-text-primary">
                        {value.title}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </div>
          </StaggerReveal>

          {/* Right column — story with pullquote */}
          <StaggerReveal
            direction="right"
            distance={20}
            delay={0.15}
            className="md:col-span-3"
          >
            <div className="border-l-2 border-primary/30 pl-6 md:pl-8">
              <div className="relative">
                {/* Large gold opening quote mark */}
                <span
                  className="absolute -left-3 -top-6 select-none font-display text-7xl leading-none text-primary/20 md:-left-4 md:-top-8 md:text-8xl"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <p className="text-base leading-relaxed text-text-secondary md:text-lg md:leading-relaxed">
                  {short}
                </p>
              </div>
            </div>
          </StaggerReveal>
        </div>
      </div>

      {/* Background decoration — DashboardIcons in corner */}
      <div className="pointer-events-none absolute bottom-0 right-0 select-none opacity-[0.04]">
        <DashboardIcons type="driver" className="size-80 md:size-96" />
      </div>
    </section>
  );
}
