"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE } from "@/lib/motion";

// ── Types ──

interface RoleInfo {
  id: string;
  name: string;
  /** SVG viewBox X coordinate (viewBox 0–100) */
  cx: number;
  /** SVG viewBox Y coordinate (viewBox 0–100) */
  cy: number;
  description: string;
  highlights: string[];
  /** Which edge the hover card anchors to */
  cardSide: "top" | "right" | "bottom" | "left";
}

// ── Data ──

const ROLES: RoleInfo[] = [
  {
    id: "drivers",
    name: "Drivers",
    cx: 50,
    cy: 14,
    description: "Find, book, and track automotive services — all from one place.",
    highlights: [
      "Book & track services",
      "Digital service history",
      "Nearby garage finder",
    ],
    cardSide: "bottom",
  },
  {
    id: "mechanics",
    name: "Mechanics",
    cx: 77,
    cy: 27,
    description: "Streamline diagnostics, repairs, and customer communication.",
    highlights: [
      "Job intake & diagnostics",
      "Parts ordering",
      "Customer portal",
    ],
    cardSide: "left",
  },
  {
    id: "garages",
    name: "Garages",
    cx: 77,
    cy: 73,
    description: "Run your shop with intelligent scheduling and team tools.",
    highlights: [
      "Appointment scheduling",
      "Shift planning",
      "Revenue analytics",
    ],
    cardSide: "left",
  },
  {
    id: "fleets",
    name: "Fleets",
    cx: 50,
    cy: 86,
    description: "Keep your fleet moving with predictive maintenance.",
    highlights: [
      "Vehicle tracking",
      "Maintenance scheduling",
      "Fuel & cost reports",
    ],
    cardSide: "top",
  },
  {
    id: "marketplace",
    name: "Marketplace",
    cx: 23,
    cy: 73,
    description: "Source parts from verified suppliers at scale.",
    highlights: [
      "OEM & aftermarket parts",
      "Verified suppliers",
      "Bulk pricing",
    ],
    cardSide: "right",
  },
  {
    id: "admin",
    name: "Admin",
    cx: 23,
    cy: 27,
    description: "Manage users, roles, commissions, and platform analytics.",
    highlights: [
      "User & role management",
      "Commission engine",
      "Analytics dashboard",
    ],
    cardSide: "right",
  },
];

// ── Particle animation styles ──

const PARTICLE_STYLES = `
@keyframes particle-flow {
  from { transform: translate(0, 0); opacity: 0.8; }
  to { transform: translate(var(--tx), var(--ty)); opacity: 0; }
}
.particle-dot {
  animation: particle-flow 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  will-change: transform;
}
`;

// ── Hover Card ──

function RoleCard({ role }: { role: RoleInfo }) {
  const positions: Record<string, React.CSSProperties> = {
    bottom: { top: "calc(100% + 12px)", left: "50%", transform: "translateX(-50%)" },
    top: { bottom: "calc(100% + 12px)", left: "50%", transform: "translateX(-50%)" },
    left: { right: "calc(100% + 12px)", top: "50%", transform: "translateY(-50%)" },
    right: { left: "calc(100% + 12px)", top: "50%", transform: "translateY(-50%)" },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.2, ease: EASE }}
      className="absolute z-20 w-56 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      style={positions[role.cardSide]}
    >
      <p className="text-sm font-medium text-slate-900">{role.name}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        {role.description}
      </p>
      <ul className="mt-2 space-y-1">
        {role.highlights.map((h) => (
          <li key={h} className="flex items-start gap-1.5 text-xs text-slate-600">
            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
            {h}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ── Section ──

export function EcosystemSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <style>{PARTICLE_STYLES}</style>

      {/* ── Title ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-[1200px] px-6"
      >
        <h2 className="text-left text-[clamp(2rem,3.5vw,4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-slate-900">
          One platform. Every role.
        </h2>
      </motion.div>

      {/* ── Desktop: network visualization ── */}
      <div className="relative mt-16 hidden md:block">
        <div className="relative mx-auto max-w-2xl lg:max-w-xl aspect-square">
          {/* Connection lines SVG */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {ROLES.map((role) => (
              <motion.line
                key={role.id}
                x1={50}
                y1={50}
                x2={role.cx}
                y2={role.cy}
                stroke="var(--color-slate-200)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.2 }}
              />
            ))}

            {/* Particle dots flowing along each line */}
            {ROLES.flatMap((role) =>
              [0, 1, 2].map((i) => (
                <circle
                  key={`${role.id}-p-${i}`}
                  cx="50"
                  cy="50"
                  r="1.5"
                  fill="var(--color-blue-300)"
                  opacity="0.8"
                  className="particle-dot"
                  style={{
                    "--tx": `${role.cx - 50}`,
                    "--ty": `${role.cy - 50}`,
                    animationDelay: `${i * 0.7}s`,
                    animationDuration: `${2.5 + i * 0.25}s`,
                  } as React.CSSProperties}
                />
              )),
            )}
          </svg>

          {/* ── Center node ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary shadow-[0_0_24px_rgba(37,99,235,0.15)] md:h-32 md:w-32"
          >
            <span className="text-sm font-semibold tracking-wide text-white md:text-base">
              ClutchD
            </span>
          </motion.div>

          {/* ── Role nodes ── */}
          {ROLES.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                ease: EASE,
                delay: 0.25 + index * 0.08,
              }}
              className="absolute"
              style={{
                left: `${role.cx}%`,
                top: `${role.cy}%`,
                transform: "translate(-50%, -50%)",
              }}
              onMouseEnter={() => setHoveredId(role.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(role.id)}
              onBlur={() => setHoveredId(null)}
              tabIndex={0}
              role="button"
              aria-label={`Ecosystem role: ${role.name}`}
            >
              {/* Node circle */}
              <div className="flex h-20 w-20 cursor-default items-center justify-center rounded-full border border-slate-200 bg-white text-center text-xs font-medium leading-tight text-slate-700 shadow-sm transition-shadow hover:shadow-md md:h-28 md:w-28 md:text-sm">
                {role.name}
              </div>

              {/* Hover card */}
              <AnimatePresence>
                {hoveredId === role.id && <RoleCard role={role} />}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Mobile: vertical card stack ── */}
      <div className="mt-12 space-y-4 px-6 md:hidden">
        {/* Central brand */}
        <div className="flex justify-center pb-2">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-[0_0_20px_rgba(37,99,235,0.12)]"
          >
            <span className="text-xs font-semibold tracking-wide text-white">
              ClutchD
            </span>
          </motion.div>
        </div>

        {ROLES.map((role, index) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE, delay: index * 0.06 }}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <p className="text-sm font-medium text-slate-900">{role.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {role.description}
            </p>
            <ul className="mt-2 space-y-1">
              {role.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-1.5 text-xs text-slate-600"
                >
                  <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
