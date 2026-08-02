"use client";

import { motion } from "motion/react";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { EASE } from "@/lib/motion";

const CAPABILITIES = [
  {
    label: "Create work orders in seconds",
    description:
      "Digital work orders replace sticky notes and loose papers. Assign jobs, set priorities, and track progress — all in real time.",
  },
  {
    label: "Complete vehicle histories",
    description:
      "Every car that enters your shop gets a permanent digital profile. Service records, photos, and notes — always at your fingertips.",
  },
  {
    label: "Smart bay scheduling",
    description:
      "Book jobs based on bay availability and technician skills. No more double-booking or idle bays.",
  },
];

function MapPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Continental outlines — simplified */}
      <path
        d="M200 150 Q240 110 300 120 Q360 130 370 180 Q380 230 340 260 Q300 290 250 270 Q200 250 200 200 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-blue-600"
      />
      <path
        d="M700 200 Q750 160 820 170 Q890 180 900 230 Q910 280 870 310 Q830 340 760 330 Q690 320 700 270 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-blue-600"
      />
      <path
        d="M400 400 Q440 360 500 370 Q560 380 570 420 Q580 460 540 490 Q500 520 440 510 Q380 500 400 450 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-blue-600"
      />

      {/* Route lines connecting regions */}
      <path
        d="M370 260 Q450 310 540 420"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-blue-400"
      />
      <path
        d="M700 330 Q620 400 540 490"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-blue-400"
      />

      {/* Waypoint dots */}
      <circle cx="300" cy="120" r="3" fill="currentColor" className="text-blue-500" />
      <circle cx="820" cy="170" r="3" fill="currentColor" className="text-blue-500" />
      <circle cx="500" cy="370" r="3" fill="currentColor" className="text-blue-500" />
    </svg>
  );
}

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

export function GarageExperienceSection() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:py-32">
      <MapPattern />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Dashboard panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          >
            <Dashboard view="garage" className="w-full" />
          </motion.div>

          {/* Right: Text content */}
          <div className="flex flex-col">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600"
            >
              For Garages
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="mt-4 text-4xl font-medium tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
            >
              Run your shop like a business.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="mt-4 text-lg leading-relaxed text-slate-500"
            >
              Manage work orders, track customer vehicles, and grow your repair
              business — all from a single dashboard designed for your shop.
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
        </div>
      </div>
    </section>
  );
}
