"use client";

import { motion } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";

import { EASE } from "@/lib/motion";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
}

interface StaggerContextValue {
  direction: NonNullable<StaggerRevealProps["direction"]>;
  distance: NonNullable<StaggerRevealProps["distance"]>;
}

const StaggerContext = createContext<StaggerContextValue>({
  direction: "up",
  distance: 24,
});

function getOffset(
  direction: StaggerRevealProps["direction"],
  distance: number,
) {
  switch (direction) {
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return { y: distance };
  }
}

export function StaggerReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.08,
  distance = 24,
  direction = "up",
  once = true,
}: StaggerRevealProps) {
  return (
    <StaggerContext.Provider value={{ direction, distance }}>
      <motion.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: delay,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { direction, distance } = useContext(StaggerContext);
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          ...offset,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            ease: EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
