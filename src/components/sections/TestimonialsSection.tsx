"use client";

import { testimonials } from "@/data/testimonials";
import { stats } from "@/data/stats";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { StatCounter } from "@/components/ui/StatCounter";

const featuredTestimonial = testimonials[0];
const remainingTestimonials = testimonials.slice(1);
const keyStats = stats.filter(
  (s) => s.label === "Verified Professionals" || s.label === "Services Completed",
);

export function TestimonialsSection() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          align="center"
          subtitle="Real stories from the people who use ClutchD every day."
        >
          Trusted by drivers, mechanics, and fleets
        </SectionHeading>

        <StaggerReveal className="mt-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <StaggerItem className="lg:col-span-2">
              <TestimonialCard featured {...featuredTestimonial} />
            </StaggerItem>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {remainingTestimonials.map((t) => (
                <StaggerItem key={t.id}>
                  <TestimonialCard {...t} />
                </StaggerItem>
              ))}
            </div>
          </div>
        </StaggerReveal>

        <div className="mt-16 grid grid-cols-2 gap-8 md:gap-16">
          {keyStats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
