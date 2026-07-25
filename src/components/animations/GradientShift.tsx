"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface GradientShiftProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  from?: string;
  to?: string;
}

export function GradientShift({
  children,
  className = "",
}: GradientShiftProps) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(212,160,17,0.3) 0%, transparent 70%)",
        }}
        animate={{
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 10,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
