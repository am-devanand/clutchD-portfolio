"use client";

import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechFeatureCard } from "@/components/ui/TechFeatureCard";
import { technology } from "@/data/technology";

export function TechnologySection() {
  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading subtitle="The infrastructure powering real-time automotive care.">
          Under the Hood
        </SectionHeading>

        <StaggerReveal className="mt-12 grid gap-6 md:grid-cols-2">
          {technology.map((feature) => (
            <StaggerItem key={feature.id}>
              <TechFeatureCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
