"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Dashboard, type DashboardView } from "@/components/dashboard/Dashboard";

const STEPS: { id: DashboardView; label: string }[] = [
  { id: "driver", label: "Request" },
  { id: "mechanic", label: "Accept" },
  { id: "fleet", label: "Track" },
  { id: "garage", label: "Pay" },
  { id: "marketplace", label: "Review" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function StepCard({
  step,
  index,
  onInView,
}: {
  step: (typeof STEPS)[number];
  index: number;
  onInView: (id: DashboardView) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  if (isInView) {
    setTimeout(() => onInView(step.id), 0);
  }

  return (
    <div
      ref={ref}
      className="flex min-h-[80vh] items-center justify-center lg:justify-start"
    >
      <div className="flex items-center gap-5">
        <span className="font-mono text-6xl font-semibold tracking-tight text-slate-900">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
          {step.label}
        </span>
      </div>
    </div>
  );
}

export function LiveDemoSection() {
  const [activeView, setActiveView] = useState<DashboardView>("driver");

  return (
    <section className="bg-background px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* LEFT — Sticky dashboard */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease }}
              >
                <Dashboard view={activeView} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT — Scrolling step sections */}
          <div className="flex flex-col divide-y divide-border-subtle">
            {STEPS.map((step, i) => (
              <StepCard
                key={step.id}
                step={step}
                index={i}
                onInView={setActiveView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
