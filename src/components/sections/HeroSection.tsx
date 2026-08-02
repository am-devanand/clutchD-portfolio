"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { EASE } from "@/lib/motion";

/* ── Subtle animated network background ── */

function NetworkGraphic() {
  const nodes = [
    { id: "a", cx: 420, cy: 120 },
    { id: "b", cx: 660, cy: 180 },
    { id: "c", cx: 720, cy: 380 },
    { id: "d", cx: 500, cy: 480 },
    { id: "e", cx: 300, cy: 340 },
  ] as const;

  const connections = [
    ["a", "b"],
    ["b", "c"],
    ["c", "d"],
    ["d", "e"],
    ["e", "a"],
    ["a", "c"],
    ["b", "d"],
  ] as const;

  const getNode = (id: string) => nodes.find((n) => n.id === id)!;

  return (
    <svg
      viewBox="0 0 960 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-blue-600)" stopOpacity={0.15} />
          <stop offset="100%" stopColor="var(--color-blue-600)" stopOpacity={0} />
        </radialGradient>
        <filter id="dot-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Connection lines */}
      {connections.map(([from, to], i) => {
        const f = getNode(from);
        const t = getNode(to);
        return (
          <motion.line
            key={`line-${i}`}
            x1={f.cx}
            y1={f.cy}
            x2={t.cx}
            y2={t.cy}
            stroke="var(--color-blue-600)"
            strokeOpacity={0.07}
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.07, duration: 1, ease: EASE }}
          />
        );
      })}

      {/* Node glows */}
      {nodes.map((node) => (
        <motion.g
          key={`glow-${node.id}`}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={32}
            fill="url(#node-glow)"
            style={{ willChange: "transform" }}
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.2, 0.35, 0.2],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: EASE }}
          />
        </motion.g>
      ))}

      {/* Node rings */}
      {nodes.map((node, i) => (
        <motion.circle
          key={`ring-${node.id}`}
          cx={node.cx}
          cy={node.cy}
          r={10}
          stroke="var(--color-blue-600)"
          strokeWidth={1}
          strokeOpacity={0.2}
          fill="none"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: EASE }}
        />
      ))}

      {/* Node dots */}
      {nodes.map((node, i) => (
        <motion.circle
          key={`dot-${node.id}`}
          cx={node.cx}
          cy={node.cy}
          r={3}
          fill="var(--color-blue-600)"
          fillOpacity={0.4}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
        />
      ))}

      {/* Traveling data dot */}
      <motion.circle
        r={2.5}
        fill="var(--color-blue-600)"
        fillOpacity={0.7}
        filter="url(#dot-glow)"
        style={{ willChange: "transform" }}
        animate={{
          cx: [420, 660, 720, 500, 300, 420],
          cy: [120, 180, 380, 480, 340, 120],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: EASE }}
      />
      {/* Trailing ghost dot */}
      <motion.circle
        r={3}
        fill="var(--color-blue-600)"
        fillOpacity={0.15}
        filter="url(#dot-glow)"
        style={{ willChange: "transform" }}
        animate={{
          cx: [420, 660, 720, 500, 300, 420],
          cy: [120, 180, 380, 480, 340, 120],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: EASE,
          delay: -1.2,
        }}
      />
    </svg>
  );
}

/* ── Scroll indicator ── */

function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-slate-400">
        Scroll
      </span>
      <div className="relative h-10 w-px bg-gradient-to-b from-slate-200 to-transparent">
        <div className="absolute left-1/2 top-0 -translate-x-1/2">
          <motion.div
            className="h-1.5 w-1.5 rounded-full bg-blue-600/50"
            style={{ willChange: "transform" }}
            animate={{
              y: [0, 32, 0],
              scaleY: [1, 0.85, 1],
              scaleX: [1, 1.08, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: EASE,
              times: [0, 0.5, 1],
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ── Hero section ── */

export function HeroSection() {
  return (
    <section className="relative min-h-[90dvh] overflow-hidden bg-white">
      <NetworkGraphic />

      {/* Subtle gradient overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(37,99,235,0.03), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[90dvh] max-w-[1200px] flex-col justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-600/75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-600" />
            </span>
            ClutchD
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          className="max-w-4xl text-balance text-[clamp(3rem,5vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-slate-900"
        >
          The connected operating system
          <br />
          <span className="text-slate-700">for automotive care.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-slate-500"
        >
          One platform connecting drivers, mechanics, garages, and fleet
          operators — transparent, efficient, and built for trust.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
          className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="/platform"
            className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
          >
            Explore the platform
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path
                d="M2.5 7h9m0 0L7 2.5M11.5 7L7 11.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link
            href="/solutions/customers"
            className="group relative inline-flex items-center gap-1.5 px-1 py-1 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            Get Early Access
            <span className="absolute -bottom-0.5 left-0 block h-px w-0 bg-slate-900 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE, delay: 0.8 }}
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
}
