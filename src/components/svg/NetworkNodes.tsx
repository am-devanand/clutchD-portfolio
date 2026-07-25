"use client";

import { motion } from "motion/react";

interface NetworkNodesProps {
  className?: string;
}

export function NetworkNodes({ className = "" }: NetworkNodesProps) {
  const nodes = [
    { id: "driver", cx: 100, cy: 180, label: "Drivers" },
    { id: "mechanic", cx: 250, cy: 80, label: "Mechanics" },
    { id: "garage", cx: 400, cy: 180, label: "Garages" },
    { id: "fleet", cx: 250, cy: 280, label: "Fleets" },
  ];

  const connections = [
    ["driver", "mechanic"],
    ["mechanic", "garage"],
    ["garage", "fleet"],
    ["fleet", "driver"],
    ["driver", "garage"],
    ["mechanic", "fleet"],
  ];

  const getNode = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <svg
      viewBox="0 0 500 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Connection lines */}
      {connections.map(([from, to], i) => {
        const f = getNode(from);
        const t = getNode(to);
        return (
          <motion.line
            key={`conn-${i}`}
            x1={f.cx}
            y1={f.cy}
            x2={t.cx}
            y2={t.cy}
            stroke="currentColor"
            strokeOpacity={0.15}
            strokeWidth={1}
            className="text-primary"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.8 }}
          />
        );
      })}

      {/* Data flow dots */}
      <motion.circle
        cx={100}
        cy={180}
        r={2}
        className="text-primary"
        fill="currentColor"
        animate={{
          cx: [100, 250, 400, 250, 100],
          cy: [180, 80, 180, 280, 180],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.g
          key={node.id}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, type: "spring", stiffness: 200, damping: 15 }}
        >
          {/* Glow */}
          <circle cx={node.cx} cy={node.cy} r={24} className="text-primary" fill="currentColor" fillOpacity={0.06} />
          {/* Ring */}
          <circle cx={node.cx} cy={node.cy} r={18} stroke="currentColor" strokeWidth={1.5} className="text-primary/50" fill="none" />
          {/* Center dot */}
          <circle cx={node.cx} cy={node.cy} r={5} className="text-primary" fill="currentColor" fillOpacity={0.8} />
          {/* Label */}
          <text
            x={node.cx}
            y={node.cy + 40}
            textAnchor="middle"
            fill="currentColor"
            className="text-primary/60"
            fontSize={12}
            fontWeight={400}
          >
            {node.label}
          </text>
        </motion.g>
      ))}

      {/* Center "Platform" node */}
      <motion.circle
        cx={250}
        cy={180}
        r={40}
        className="text-primary"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 4"
        fill="none"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.6 }}
        animate={{ rotate: 360 }}
        style={{ originX: "250px", originY: "180px" }}
      />
      <motion.text
        x={250}
        y={184}
        textAnchor="middle"
        className="text-primary/40"
        fill="currentColor"
        fontSize={10}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2 }}
      >
        ClutchD
      </motion.text>
    </svg>
  );
}
