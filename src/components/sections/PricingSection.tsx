"use client";

import { pricing } from "@/data/pricing";
import { faq } from "@/data/faq";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanCard } from "@/components/ui/PlanCard";
import { Accordion } from "@/components/ui/Accordion";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

const curatedFaq: AccordionItem[] = faq
  .filter(
    (f) => f.category === "Getting Started" || f.category === "Pricing",
  )
  .slice(0, 4)
  .map((f, i) => ({
    id: `pricing-faq-${i}`,
    title: f.question,
    content: f.answer,
  }));

export function PricingSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          align="center"
          subtitle="Start free. Upgrade when you need more."
        >
          Simple pricing. No surprises.
        </SectionHeading>

        <StaggerReveal className="mt-12">
          <div className="mx-auto max-w-2xl">
            <Accordion items={curatedFaq} />
          </div>
        </StaggerReveal>

        <StaggerReveal className="mt-16" stagger={0.15}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pricing.map((plan) => (
              <StaggerItem key={plan.id}>
                <PlanCard
                  name={plan.name}
                  description={plan.description}
                  price={plan.price}
                  interval={plan.interval}
                  popular={plan.popular}
                  features={plan.features}
                  cta={plan.cta}
                />
              </StaggerItem>
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
