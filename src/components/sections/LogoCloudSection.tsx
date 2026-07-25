"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const partners = [
  "Accel Partners",
  "Sequoia India",
  "Tiger Global",
  "Y Combinator",
  "Matrix Partners",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: [0.16, 1, 0.3, 1],
      duration: 0.5,
    },
  },
};

export function LogoCloudSection() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading subtitle="Backed by the best in the industry.">
          {""}
        </SectionHeading>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {partners.map((name) => (
            <motion.div
              key={name}
              variants={cardVariants}
              className="flex-shrink-0 rounded-xl border border-border-subtle bg-background/50 px-6 py-4 text-sm font-medium text-text-muted"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
