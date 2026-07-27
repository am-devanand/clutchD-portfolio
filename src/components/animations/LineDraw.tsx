"use client";

import { motion } from "motion/react";

interface LineDrawProps {
  className?: string;
  direction?: "horizontal" | "vertical";
  delay?: number;
  duration?: number;
  color?: string;
}

export function LineDraw({
  className = "",
  direction = "horizontal",
  delay = 0,
  duration = 1.5,
}: LineDrawProps) {
  return (
    <motion.div
      initial={{ scaleX: direction === "horizontal" ? 0 : 1, scaleY: direction === "vertical" ? 0 : 1 }}
      whileInView={{ scaleX: 1, scaleY: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay,
        duration,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      style={{ originX: 0, originY: 0 }}
      className={`bg-primary/60 ${direction === "horizontal" ? "h-px w-full" : "w-px"} ${className}`}
    />
  );
}
