"use client";

import { motion } from "motion/react";
import { Dashboard } from "@/components/dashboard/Dashboard";

function MapPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-5"
      viewBox="0 0 1200 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Continental outlines */}
      <path
        d="M150 120 Q180 80 230 90 Q280 100 290 150 Q300 200 260 230 Q220 260 190 240 Q160 220 150 180 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />
      <path
        d="M350 180 Q400 130 470 140 Q540 150 560 200 Q580 250 540 290 Q500 330 440 320 Q380 310 360 270 Q340 230 350 180 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />
      <path
        d="M750 250 Q800 200 870 210 Q940 220 960 270 Q980 320 940 360 Q900 400 840 390 Q780 380 760 340 Q740 300 750 250 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />
      <path
        d="M920 100 Q970 60 1040 70 Q1110 80 1130 130 Q1150 180 1110 210 Q1070 240 1010 230 Q950 220 930 180 Q910 140 920 100 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />
      <path
        d="M100 400 Q140 360 200 370 Q260 380 270 420 Q280 460 250 490 Q220 520 170 510 Q120 500 100 460 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />
      <path
        d="M80 550 Q120 510 180 520 Q240 530 250 570 Q260 610 230 640 Q200 670 150 660 Q100 650 80 610 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-600"
      />

      {/* Route lines connecting regions */}
      <path
        d="M230 230 Q300 280 350 270"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-slate-400"
      />
      <path
        d="M560 290 Q650 310 750 340"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-slate-400"
      />
      <path
        d="M270 490 Q350 420 440 410"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-slate-400"
      />
      <path
        d="M940 360 Q1020 380 1080 300"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-slate-400"
      />
      <path
        d="M170 510 Q200 560 180 610"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
        className="text-slate-400"
      />

      {/* Waypoint dots */}
      <circle cx="230" cy="90" r="3" fill="currentColor" className="text-slate-500" />
      <circle cx="470" cy="140" r="3" fill="currentColor" className="text-slate-500" />
      <circle cx="870" cy="210" r="3" fill="currentColor" className="text-slate-500" />
      <circle cx="1040" cy="70" r="3" fill="currentColor" className="text-slate-500" />
      <circle cx="200" cy="370" r="3" fill="currentColor" className="text-slate-500" />
      <circle cx="180" cy="520" r="3" fill="currentColor" className="text-slate-500" />
    </svg>
  );
}

export function FleetExperienceSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      <MapPattern />

      <div className="relative z-10">
        {/* Text content */}
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600"
          >
            For Fleet Operators
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-4xl font-medium tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
          >
            Your entire fleet. One dashboard.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-500"
          >
            Track vehicles, manage service schedules, and reduce downtime across
            your entire fleet.
          </motion.p>
        </div>

        {/* Dashboard showcase — full bleed on large screens */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated lg:rounded-none lg:border-x-0">
            <Dashboard view="fleet" className="w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
