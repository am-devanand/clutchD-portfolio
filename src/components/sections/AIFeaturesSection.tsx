"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { EASE } from "@/lib/motion";


// ── Feature Data ──

interface Feature {
  id: string;
  title: string;
  description: string;
  detail: string;
}

const FEATURES: Feature[] = [
  {
    id: "predictive",
    title: "Predictive Maintenance",
    description:
      "AI analyzes thousands of data points from vehicle sensors to predict component failures before they happen.",
    detail:
      "Reduce unplanned downtime by up to 60% with early warnings that give you time to schedule repairs on your terms.",
  },
  {
    id: "smart-pricing",
    title: "Smart Pricing Engine",
    description:
      "Dynamic algorithms adjust service pricing in real time based on demand, parts availability, and mechanic expertise.",
    detail:
      "Drivers get fair, transparent pricing. Mechanics maximize revenue with data-backed rate optimization.",
  },
  {
    id: "diagnostics",
    title: "Automated Diagnostics",
    description:
      "Instant AI-powered scan of vehicle health reports — no expensive diagnostic tools required.",
    detail:
      "Describe the symptoms and our engine cross-references thousands of issue patterns to identify root cause in seconds.",
  },
  {
    id: "matching",
    title: "Intelligent Matching",
    description:
      "Pairs drivers with mechanics based on expertise, location, availability, and past service quality.",
    detail:
      "The more you use ClutchD, the smarter the matches become — learning preferences and building trusted relationships.",
  },
  {
    id: "fleet-optimization",
    title: "Fleet Route Optimization",
    description:
      "AI plans optimal routes and service schedules across your entire fleet to minimize fuel and downtime.",
    detail:
      "Reduce operational costs by up to 25% with machine learning that adapts to traffic, driver behavior, and service needs.",
  },
];

// ── Custom SVG Icons ──

function PredictiveIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 17 L7 12.5 L11 17 L15 10 L19 14 L21 11" />
      <path d="M21 4 L21 11" opacity="0.4" />
      <circle cx="21" cy="4" r="1.5" fill="currentColor" stroke="none" opacity="0.25" />
    </svg>
  );
}

function SmartPricingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2 L20 8 L20 16 L12 22 L4 16 L4 8 Z" />
      <path d="M12 7 L16 10 L12 13 L8 10 Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 13 L12 18" opacity="0.4" />
      <path d="M16 2 L16 5" opacity="0.4" />
      <path d="M8 2 L8 5" opacity="0.4" />
    </svg>
  );
}

function DiagnosticsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2 L12 6" />
      <path d="M12 18 L12 22" />
      <path d="M2 12 L6 12" />
      <path d="M18 12 L22 12" />
    </svg>
  );
}

function MatchingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="4" />
      <circle cx="16" cy="16" r="4" />
      <path d="M10.5 10.5 L13.5 13.5" strokeDasharray="2 2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" fillOpacity="0.2" />
      <path d="M4 4 L6 6" opacity="0.4" />
      <path d="M18 18 L20 20" opacity="0.4" />
    </svg>
  );
}

function FleetIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 18 L7 18" />
      <path d="M17 18 L21 18" />
      <circle cx="7" cy="18" r="2" fill="currentColor" fillOpacity="0.15" />
      <circle cx="17" cy="18" r="2" fill="currentColor" fillOpacity="0.15" />
      <path d="M7 16 L10 8 L14 8 L17 16" />
      <path d="M10 3 L14 3" />
      <path d="M12 3 L12 8" />
      <path d="M10 5 L10 8" opacity="0.3" />
      <path d="M14 5 L14 8" opacity="0.3" />
    </svg>
  );
}

const ICONS = [
  <PredictiveIcon key="pred" />,
  <SmartPricingIcon key="price" />,
  <DiagnosticsIcon key="diag" />,
  <MatchingIcon key="match" />,
  <FleetIcon key="fleet" />,
];

// ── Neural Network SVG (persistent visual) ──

const NODES = [
  { x: 200, y: 40, label: "PREDICT" },
  { x: 342, y: 110, label: "PRICING" },
  { x: 342, y: 330, label: "DIAGNOSE" },
  { x: 200, y: 400, label: "MATCH" },
  { x: 58, y: 330, label: "FLEET" },
  { x: 58, y: 110, label: "DATA" },
];

const CX = 200;
const CY = 220;

function NeuralNetwork({ activeIndex }: { activeIndex: number }) {
  return (
    <svg
      viewBox="0 0 400 460"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Subtle background dot grid */}
      <defs>
        <pattern id="nn-dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.4" fill="var(--color-slate-300)" />
        </pattern>
        <filter id="nn-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="400" height="460" fill="url(#nn-dots)" opacity="0.35" />

      {/* Connection lines */}
      {NODES.map((node, i) => (
        <motion.line
          key={`line-${i}`}
          x1={CX}
          y1={CY}
          x2={node.x}
          y2={node.y}
          stroke={i === activeIndex ? "var(--color-blue-600)" : "var(--color-slate-200)"}
          strokeWidth={i === activeIndex ? 2 : 1}
          opacity={i === activeIndex ? 1 : 0.6}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: EASE, delay: 0.05 * i }}
        />
      ))}

      {/* Secondary connections (between outer nodes for network feel) */}
      <motion.line
        x1={NODES[0].x} y1={NODES[0].y}
        x2={NODES[1].x} y2={NODES[1].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
      />
      <motion.line
        x1={NODES[1].x} y1={NODES[1].y}
        x2={NODES[2].x} y2={NODES[2].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
      />
      <motion.line
        x1={NODES[2].x} y1={NODES[2].y}
        x2={NODES[3].x} y2={NODES[3].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
      />
      <motion.line
        x1={NODES[3].x} y1={NODES[3].y}
        x2={NODES[4].x} y2={NODES[4].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7, ease: EASE }}
      />
      <motion.line
        x1={NODES[4].x} y1={NODES[4].y}
        x2={NODES[5].x} y2={NODES[5].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8, ease: EASE }}
      />
      <motion.line
        x1={NODES[5].x} y1={NODES[5].y}
        x2={NODES[0].x} y2={NODES[0].y}
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="3 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.9, ease: EASE }}
      />

      {/* Outer ring nodes */}
      {NODES.map((node, i) => (
        <g key={`node-${i}`}>
          {/* Glow ring for active */}
          {i === activeIndex && (
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={14}
              fill="none"
              stroke="var(--color-blue-600)"
              strokeWidth="3"
              opacity={0.2}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.15 }}
              transition={{ duration: 0.6, repeat: Infinity, ease: EASE }}
              style={{ willChange: "transform" }}
            />
          )}
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={i === activeIndex ? 10 : 7}
            fill={i === activeIndex ? "var(--color-blue-600)" : "var(--color-white)"}
            stroke={i === activeIndex ? "var(--color-blue-600)" : "var(--color-slate-300)"}
            strokeWidth={2}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.12 * i + 0.25, ease: EASE }}
            filter={i === activeIndex ? "url(#nn-glow)" : undefined}
          />
          {/* Label */}
          <text
            x={node.x}
            y={node.y + (i < 3 ? 24 : -18)}
            textAnchor="middle"
            fill={i === activeIndex ? "var(--color-blue-600)" : "var(--color-slate-400)"}
            fontSize="7"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="600"
            letterSpacing="1.2"
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Center hub */}
      <motion.circle
        cx={CX}
        cy={CY}
        r={28}
        fill="var(--color-blue-600)"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <motion.circle
        cx={CX}
        cy={CY}
        r={34}
        fill="none"
        stroke="var(--color-blue-600)"
        strokeWidth="1"
        opacity={0.25}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
      />
      <motion.circle
        cx={CX}
        cy={CY}
        r={42}
        fill="none"
        stroke="var(--color-blue-600)"
        strokeWidth="0.5"
        opacity={0.1}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
      />
      <text
        x={CX}
        y={CY + 3}
        textAnchor="middle"
        fill="var(--color-white)"
        fontSize="10"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="600"
        letterSpacing="0.5"
      >
        AI
      </text>
    </svg>
  );
}

// ── Feature Item ──

function FeatureItem({
  feature,
  icon,
  index,
  activeIndex,
  onEnter,
}: {
  feature: Feature;
  icon: React.ReactNode;
  index: number;
  activeIndex: number;
  onEnter: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-30% 0px -40% 0px" });

  useEffect(() => {
    if (inView) onEnter(index);
  }, [inView, index, onEnter]);

  const isActive = activeIndex === index;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
      className={`rounded-2xl border p-6 transition-all duration-500 ${
        isActive
          ? "border-blue-100 bg-blue-50/40 shadow-[0_0_20px_rgba(37,99,235,0.06)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex items-start gap-5">
        {/* Icon box */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${
            isActive
              ? "border-blue-200 bg-white text-blue-600"
              : "border-slate-200 bg-white text-slate-400"
          }`}
        >
          {icon}
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <h3
            className={`text-lg font-medium transition-colors duration-500 ${
              isActive ? "text-slate-900" : "text-slate-700"
            }`}
          >
            {feature.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {feature.description}
          </p>
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: isActive ? "auto" : 0,
              opacity: isActive ? 1 : 0,
            }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mt-2 overflow-hidden text-sm leading-relaxed text-slate-400"
          >
            {feature.detail}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

// ── Section ──

export function AIFeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Stable callback for child items
  const handleEnter = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="bg-slate-50 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600">
            AI Capabilities
          </p>
          <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-slate-900 md:text-5xl">
            Intelligence that powers every decision.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-500">
            ClutchD&apos;s AI layer works silently across the platform — predicting
            failures, optimizing routes, and connecting the right people at the
            right time.
          </p>
        </motion.div>

        {/* ── Desktop: 2-column sticky-scroll narrative ── */}
        <div className="relative mt-16 hidden lg:grid lg:grid-cols-2 lg:gap-20">
          {/* Left: Persistent neural network visual */}
          <div className="relative">
            <div className="sticky top-24 flex h-[70vh] items-center justify-center">
              <div className="w-full max-w-md">
                <NeuralNetwork activeIndex={activeIndex} />
              </div>
            </div>
          </div>

          {/* Right: Scrollable feature list */}
          <div className="flex flex-col gap-4">
            {FEATURES.map((feature, i) => (
              <FeatureItem
                key={feature.id}
                feature={feature}
                icon={ICONS[i]}
                index={i}
                activeIndex={activeIndex}
                onEnter={handleEnter}
              />
            ))}
          </div>
        </div>

        {/* ── Mobile: Stacked layout ── */}
        <div className="mt-12 lg:hidden">
          {/* Smaller neural network for mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto mb-10 max-w-xs"
          >
            <NeuralNetwork activeIndex={activeIndex} />
          </motion.div>

          <div className="flex flex-col gap-4">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              >
                <FeatureItem
                  feature={feature}
                  icon={ICONS[i]}
                  index={i}
                  activeIndex={activeIndex}
                  onEnter={handleEnter}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
