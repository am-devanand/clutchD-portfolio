"use client";

import { motion } from "motion/react";

interface ConnectorLinesProps {
  className?: string;
}

export function ConnectorLines({ className = "" }: ConnectorLinesProps) {
  return (
    <svg
      viewBox="0 0 400 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Horizontal connector between nodes */}
      <motion.line
        x1={60}
        y1={50}
        x2={340}
        y2={50}
        stroke="currentColor"
        strokeOpacity={0.2}
        strokeWidth={1}
        className="text-primary"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Nodes */}
      {[60, 200, 340].map((x, i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={50}
          r={6}
          className="text-primary"
          stroke="currentColor"
          strokeWidth={1.5}
          fill="none"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.3, type: "spring", stiffness: 200, damping: 15 }}
        />
      ))}

      {/* Data flow dots */}
      <motion.circle
        cx={60}
        cy={50}
        r={2}
        className="text-primary"
        fill="currentColor"
        animate={{ cx: [60, 200, 340, 200, 60] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}
