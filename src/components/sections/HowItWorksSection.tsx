"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineNode } from "@/components/ui/TimelineNode";
import { NetworkNodes } from "@/components/svg/NetworkNodes";
import { steps } from "@/data/how-it-works";

export function HowItWorksSection() {
  return (
    <section className="bg-background px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          subtitle="From breakdown to back on the road in three simple steps."
        >
          How It Works
        </SectionHeading>

        <div className="mt-12 grid gap-16 md:grid-cols-2">
          {/* Left column — intro + decorative network */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-between"
          >
            <p className="text-lg leading-relaxed text-text-secondary">
              Your car should not wait. And neither should you.
            </p>

            <NetworkNodes className="pointer-events-none mt-8 h-64 w-full opacity-40" />
          </motion.div>

          {/* Right column — timeline steps */}
          <div className="flex flex-col">
            {steps.map((step, index) => (
              <TimelineNode
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
