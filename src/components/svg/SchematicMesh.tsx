"use client";

import { motion } from "motion/react";

interface SchematicMeshProps {
  className?: string;
}

export function SchematicMesh({ className = "" }: SchematicMeshProps) {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Grid lines */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.line
          key={`h-${i}`}
          x1={0}
          y1={i * 80 + 40}
          x2={800}
          y2={i * 80 + 40}
          stroke="currentColor"
          strokeOpacity={0.06}
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: i * 0.1, duration: 0.8, ease: "easeInOut" }}
        />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.line
          key={`v-${i}`}
          x1={i * 80 + 40}
          y1={0}
          x2={i * 80 + 40}
          y2={600}
          stroke="currentColor"
          strokeOpacity={0.06}
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: i * 0.05, duration: 0.6, ease: "easeInOut" }}
        />
      ))}

      {/* Connection points */}
      {[
        [200, 150],
        [400, 100],
        [600, 200],
        [300, 350],
        [500, 400],
        [400, 500],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={`node-${i}`}
          cx={cx}
          cy={cy}
          r={4}
          fill="currentColor"
          className="text-primary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
        />
      ))}

      {/* Connecting lines between nodes */}
      <motion.path
        d="M200 150 L400 100 L600 200 L500 400 L300 350 L200 150"
        stroke="currentColor"
        className="text-primary/30"
        strokeWidth={1}
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M400 100 L400 500 L500 400"
        stroke="currentColor"
        className="text-primary/20"
        strokeWidth={1}
        fill="none"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut" }}
      />

      {/* Data flow dots */}
      <motion.circle
        cx={200}
        cy={150}
        r={2}
        className="text-primary"
        fill="currentColor"
        animate={{
          cx: [200, 400, 600, 500, 300, 200],
          cy: [150, 100, 200, 400, 350, 150],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Car silhouette outline */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="text-primary"
      >
        <path
          d="M280 420 L320 380 L480 380 L520 420 L560 420 C560 420 570 440 550 440 L530 440 C510 440 510 420 490 420 L310 420 C290 420 290 440 270 440 L250 440 C230 440 240 420 240 420 L280 420 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeOpacity={0.4}
        />
        <circle cx={330} cy={430} r={12} fill="none" stroke="currentColor" strokeWidth={1.5} strokeOpacity={0.4} />
        <circle cx={470} cy={430} r={12} fill="none" stroke="currentColor" strokeWidth={1.5} strokeOpacity={0.4} />
      </motion.g>
    </svg>
  );
}
