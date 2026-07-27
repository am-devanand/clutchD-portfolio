"use client";

import { motion } from "framer-motion";
import { Dashboard } from "@/components/dashboard/Dashboard";

const EASE = [0.16, 1, 0.3, 1] as const;

export function GarageExperienceSection() {
  return (
    <section className="overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600"
        >
          For Garages
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="mt-4 text-4xl font-medium tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
        >
          Run your shop like a business.
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="mx-auto mt-4 max-w-2xl text-lg text-slate-500"
        >
          Manage work orders, track customer vehicles, and grow your
          repair business — all from one place.
        </motion.p>
      </div>

      {/* Full-width dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
        className="mt-12"
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated lg:rounded-none lg:border-x-0">
          <Dashboard view="garage" className="w-full" />
        </div>
      </motion.div>
    </section>
  );
}
