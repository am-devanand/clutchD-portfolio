"use client";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

const faqItems = [
  { question: "How does ClutchD work?", answer: "ClutchD connects drivers with verified mechanics, garages, and fleet operators through a unified platform." },
  { question: "Is ClutchD free?", answer: "Yes, the basic plan is free. Premium features are available on paid plans." },
  { question: "How do payments work?", answer: "Payments are held in escrow and released only when you're satisfied with the service." },
  { question: "Can I use ClutchD for my fleet?", answer: "Yes, ClutchD offers fleet management plans for businesses of all sizes." },
];

export function FAQSection() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading subtitle="Common questions about the platform.">
          Frequently Asked Questions
        </SectionHeading>
        <div className="mt-12">
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
