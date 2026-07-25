"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
}

export function StaggerReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.1,
  distance = 30,
  direction = "up",
  once = true,
}: StaggerRevealProps) {
  const getInitial = () => {
    switch (direction) {
      case "up":
        return { y: distance };
      case "down":
        return { y: -distance };
      case "left":
        return { x: distance };
      case "right":
        return { x: -distance };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getInitial() }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          delay,
          staggerChildren: stagger,
          ease: [0.16, 1, 0.3, 1],
          duration: 0.6,
        },
      }}
      viewport={{ once, margin: "-60px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
