"use client";

import { useRef } from "react";
import { useInView, motion } from "motion/react";

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const displayValue = isInView ? value.toLocaleString() : "—";

  return (
    <div ref={ref} className="flex flex-col items-center gap-1 text-center">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-3xl font-semibold tracking-tight text-primary md:text-4xl"
      >
        {prefix}
        {displayValue}
        {suffix}
      </motion.span>
      <span className="text-xs text-slate-400 md:text-sm">{label}</span>
    </div>
  );
}
