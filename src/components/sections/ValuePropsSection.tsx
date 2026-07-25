"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechFeatureCard } from "@/components/ui/TechFeatureCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { technology } from "@/data/technology";
import { testimonials } from "@/data/testimonials";

export function ValuePropsSection() {
  const firstTestimonial = testimonials[0];

  return (
    <section className="relative bg-surface px-6 py-24 lg:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-primary-glow/10 absolute -right-20 -top-20 h-96 w-96 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading subtitle="Every feature is engineered to remove friction — from first click to job completion.">
          Built for the real world
        </SectionHeading>

        {/* Tech feature cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {technology.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
            >
              <TechFeatureCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            </motion.div>
          ))}
        </div>

        {/* Testimonial pullquote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16"
        >
          <GlassCard className="p-8 md:p-10">
            <span className="font-display text-6xl leading-none text-primary/20">
              &ldquo;
            </span>
            <p className="mt-2 text-lg leading-relaxed text-text-secondary md:text-xl">
              {firstTestimonial.quote}
            </p>
            <p className="mt-4 text-sm font-medium text-text-primary">
              {firstTestimonial.name}
            </p>
            <p className="text-xs text-text-muted">
              {firstTestimonial.role}, {firstTestimonial.location}
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
