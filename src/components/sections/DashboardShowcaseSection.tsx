"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Dashboard, type DashboardView } from "@/components/dashboard/Dashboard";
import { dashboards } from "@/data/dashboards";
import { EASE } from "@/lib/motion";

// ── Data ──

const VIEW_TABS: { id: DashboardView; label: string }[] = [
  { id: "driver", label: "Driver" },
  { id: "mechanic", label: "Mechanic" },
  { id: "garage", label: "Garage" },
  { id: "fleet", label: "Fleet" },
];

const VIEW_IDS: DashboardView[] = VIEW_TABS.map((t) => t.id);

// ── Section ──

export function DashboardShowcaseSection() {
  const [activeView, setActiveView] = useState<DashboardView>("driver");
  const activeIndex = VIEW_IDS.indexOf(activeView);
  const activeDashboard = dashboards[activeIndex];

  return (
    <section className="bg-slate-50 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <SectionHeading subtitle="Every role gets a dashboard designed for how they work.">
            One Platform, Four Perspectives
          </SectionHeading>
        </motion.div>

        {/* ── View Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          className="mt-10 flex justify-center"
        >
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {VIEW_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeView === tab.id
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {activeView === tab.id && (
                  <motion.span
                    layoutId="active-tab"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Dashboard Preview ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
          className="mt-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
        >
          <BrowserFrame>
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeView}
                  layout
                  initial={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.98, filter: "blur(2px)" }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <Dashboard
                    view={activeView}
                    className="rounded-none border-0 shadow-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </BrowserFrame>
        </motion.div>

        {/* ── Info Panel ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mt-10 text-center"
          >
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              {activeDashboard.roleLabel}
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-slate-900">
              {activeDashboard.headline}
            </h3>

            <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {activeDashboard.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-slate-600"
                >
                  <span className="mt-0.5 shrink-0 text-primary">
                    &#10003;
                  </span>
                  <span className="text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 inline-block rounded-lg border border-border-subtle bg-white px-5 py-3">
              <p className="text-xs text-slate-400">
                {activeDashboard.metric.label}
              </p>
              <p className="text-2xl font-semibold text-primary">
                {activeDashboard.metric.value}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="/platform"
            className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-6 py-3 text-sm text-primary transition-all duration-300 hover:border-primary/60 hover:bg-blue-50 hover:shadow-[0_0_24px_rgba(37,99,235,0.12)]"
          >
            See all dashboards
            <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">&rarr;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
