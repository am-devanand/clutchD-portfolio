"use client";

import { motion } from "motion/react";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { EASE } from "@/lib/motion";

const CAPABILITIES = [
  {
    label: "Find nearby mechanics in seconds",
    description:
      "Locate trusted professionals near you with real-time availability and pricing.",
  },
  {
    label: "Real-time service tracking",
    description:
      "Watch your repair progress live — no more guessing when your car will be ready.",
  },
  {
    label: "Digital service history",
    description:
      "Every service recorded automatically. Know what was done, when, and by whom.",
  },
];

function CapabilityLine({
  label,
  description,
  index,
}: {
  label: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.12, ease: EASE }}
      className="group flex items-start gap-4 border-b border-slate-100 py-4 last:border-b-0"
    >
      {/* Dot indicator */}
      <span className="mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-125" />

      {/* Text */}
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="mt-0.5 text-sm text-slate-500">{description}</p>
      </div>
    </motion.div>
  );
}

export function DriverExperienceSection() {
  return (
    <section className="bg-white px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Text content */}
          <div className="flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600"
            >
              For Drivers
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="mt-4 text-4xl font-medium tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
            >
              Your car. Fixed right.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="mt-4 text-lg leading-relaxed text-slate-500"
            >
              From finding the right mechanic to tracking every repair, we give
              you complete control over your car&apos;s maintenance — no calls,
              no hassle, no surprises.
            </motion.p>

            {/* Capability strips */}
            <div className="mt-10 divide-y divide-slate-100">
              {CAPABILITIES.map((cap, i) => (
                <CapabilityLine
                  key={cap.label}
                  label={cap.label}
                  description={cap.description}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Right: Dashboard panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
          >
            <Dashboard view="driver" className="w-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
