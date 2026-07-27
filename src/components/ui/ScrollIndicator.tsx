"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // MotionValue `scaleX` doesn't serialize server-side; browser extensions may also inject attributes
  return (
    <motion.div
      className="fixed left-0 top-0 z-50 h-[2px] origin-left bg-primary shadow-[0_0_8px_rgba(37,99,235,0.4)]"
      style={{ scaleX }}
      suppressHydrationWarning
    />
  );
}
