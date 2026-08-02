"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "motion/react";
import Link from "next/link";
import { EASE } from "@/lib/motion";

/* ─────────────────────────────────────────────────────────────
   Radial geometry — single source of truth.
   All values are percentages of the (always-square) container,
   so the layout stays perfectly symmetrical at every size with
   zero hardcoded pixel offsets. They are also exposed as CSS
   custom properties for the stylesheet layer below.
   ───────────────────────────────────────────────────────────── */

const MODULE_COUNT = 6;
const STEP_ANGLE = 360 / MODULE_COUNT; // 60°
const RADIUS = 36; // % of container: center → node-center distance
const NODE_SIZE = 19; // % of container: outer node diameter
const CENTER_SIZE = NODE_SIZE * 1.25; // 25% larger than outer nodes
const LINE_COLOR = "var(--color-slate-300)";
const ANIMATION_DURATION = "0.6s";

const RADIAL_VARS = {
  "--radius": `${RADIUS}%`,
  "--node-size": `${NODE_SIZE}%`,
  "--center-size": `${CENTER_SIZE}%`,
  "--line-color": LINE_COLOR,
  "--animation-duration": ANIMATION_DURATION,
} as React.CSSProperties;

/** Polar position for module index i. Angle 0° = top, clockwise. */
const snap = (n: number) => Math.round(n * 1e4) / 1e4;

const polar = (i: number) => {
  const rad = ((i * STEP_ANGLE - 90) * Math.PI) / 180;
  const cos = snap(Math.cos(rad));
  const sin = snap(Math.sin(rad));
  return {
    /** Node-center X, in % of container */
    x: 50 + RADIUS * cos,
    /** Node-center Y, in % of container */
    y: 50 + RADIUS * sin,
    cos,
    sin,
  };
};

/* ── Module icons (stroke-based, consistent 1.5px weight) ── */

function IconCar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M19 17h2v-3.5a1 1 0 0 0-.1-.4l-1.6-4.1A2 2 0 0 0 17.5 8H6.5a2 2 0 0 0-1.8 1.1l-1.6 4a1 1 0 0 0-.1.4V17h2" />
      <path d="M5 17H3v-3l1-3h16l1 3v3h-2" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
      <path d="M7.5 13h9" />
    </svg>
  );
}

function IconWrench() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function IconGarage() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-4h6v4" />
      <path d="M9 11h.01M15 11h.01M9 14h.01M15 14h.01" />
    </svg>
  );
}

function IconFleet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}

function IconMarketplace() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function IconAdmin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

const ROLE_ICONS: Record<string, React.ReactNode> = {
  drivers: <IconCar />,
  mechanics: <IconWrench />,
  garages: <IconGarage />,
  fleets: <IconFleet />,
  marketplace: <IconMarketplace />,
  admin: <IconAdmin />,
};

const ROLE_INDEX: Record<string, string> = {
  drivers: "01",
  mechanics: "02",
  garages: "03",
  fleets: "04",
  marketplace: "05",
  admin: "06",
};

/* ── Types & data ── */

interface RoleInfo {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  /** Internal route; omitted for modules with no page (Admin). */
  href?: string;
}

const ROLES: RoleInfo[] = [
  {
    id: "drivers",
    name: "Drivers",
    href: "/solutions/customers",
    description: "Find, book, and track automotive services — all from one place.",
    highlights: ["Book & track services", "Digital service history", "Nearby garage finder"],
  },
  {
    id: "mechanics",
    name: "Mechanics",
    href: "/solutions/mechanics",
    description: "Streamline diagnostics, repairs, and customer communication.",
    highlights: ["Job intake & diagnostics", "Parts ordering", "Customer portal"],
  },
  {
    id: "garages",
    name: "Garages",
    href: "/solutions/garages",
    description: "Run your shop with intelligent scheduling and team tools.",
    highlights: ["Appointment scheduling", "Shift planning", "Revenue analytics"],
  },
  {
    id: "fleets",
    name: "Fleets",
    href: "/solutions/fleet",
    description: "Keep your fleet moving with predictive maintenance.",
    highlights: ["Vehicle tracking", "Maintenance scheduling", "Fuel & cost reports"],
  },
  {
    id: "marketplace",
    name: "Marketplace",
    href: "/marketplace",
    description: "Source parts from verified suppliers at scale.",
    highlights: ["OEM & aftermarket parts", "Verified suppliers", "Bulk pricing"],
  },
  {
    id: "admin",
    name: "Admin",
    description: "Manage users, roles, commissions, and platform analytics.",
    highlights: ["User & role management", "Commission engine", "Analytics dashboard"],
  },
];

/* ── Detail panel (single stable card below the radial) ── */

function RoleDetailPanel({ role }: { role: RoleInfo }) {
  return (
    <motion.div
      key={role.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="flex h-full w-full items-center gap-4"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
        {ROLE_ICONS[role.id]}
      </div>

      <div className="min-w-0 flex-1">
        <p className="mb-1 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-slate-400">
          Module {ROLE_INDEX[role.id]}
        </p>
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-slate-900">{role.name}</h3>
          {role.href && (
            <Link
              href={role.href}
              className="text-xs font-medium text-blue-600 transition-colors hover:text-blue-700"
              aria-label={`Open ${role.name} page`}
            >
              Open page →
            </Link>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs leading-relaxed text-slate-500">
          {role.description}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {role.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[0.6875rem] font-medium text-slate-600"
            >
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/* ── Hub gauge face (instrument dial center) ── */

function HubFace({ inspecting }: { inspecting: boolean }) {
  const reducedMotion = useReducedMotion();
  const ticks = Array.from({ length: 12 }, (_, k) => {
    const major = k % 2 === 0;
    const angle = ((k * 30 - 90) * Math.PI) / 180;
    const cos = snap(Math.cos(angle));
    const sin = snap(Math.sin(angle));
    const r1 = major ? 40 : 43;
    return (
      <line
        key={k}
        x1={50 + cos * r1}
        y1={50 + sin * r1}
        x2={50 + cos * 46.5}
        y2={50 + sin * 46.5}
        stroke={major ? "var(--color-slate-400)" : "var(--color-slate-300)"}
        strokeWidth={major ? 1 : 0.5}
        strokeLinecap="round"
      />
    );
  });

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-slate-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="47.5" fill="none" stroke="var(--color-slate-200)" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="var(--color-slate-200)" strokeWidth="0.5" strokeDasharray="1.5 2.5" />
        {ticks}
        {!reducedMotion && (
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "50px 50px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 16, ease: "linear", repeat: Infinity }}
          >
            <line x1="50" y1="50" x2="50" y2="14" stroke="var(--color-blue-500)" strokeWidth="0.75" strokeLinecap="round" opacity="0.3" />
          </motion.g>
        )}
        <circle cx="50" cy="50" r="1.25" fill="var(--color-blue-500)" opacity="0.4" />
      </svg>

      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-slate-900">
        ClutchD
      </span>
      <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-slate-400">
        Connected
      </span>
      <span className="relative mt-1.5 flex h-1.5 w-1.5">
        {inspecting && !reducedMotion && (
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-60"
            aria-hidden="true"
            animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <motion.span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${inspecting ? "bg-blue-500" : "bg-blue-500/50"}`}
          animate={!inspecting && !reducedMotion ? { opacity: [0.35, 0.9, 0.35] } : undefined}
          transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
        />
      </span>
    </div>
  );
}

/* ── Radial visualization (desktop / tablet) ── */

function RadialVisualization() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const activeRole = ROLES.find((r) => r.id === hoveredId) ?? null;

  const handleEnter = (id: string) => setHoveredId(id);
  const handleLeave = () => setHoveredId(null);

  return (
    <div className="relative">
      <div
        className="relative mx-auto aspect-square w-full max-w-2xl lg:max-w-xl"
        style={RADIAL_VARS}
        role="navigation"
        aria-label="ClutchD ecosystem modules"
      >
        {/* ── Light pool behind the radial (DESIGN.md §7 instrument) ── */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: `${RADIUS * 2.4}%`, height: `${RADIUS * 2.4}%` }}
          aria-hidden="true"
          initial={false}
          animate={reducedMotion ? undefined : { scale: [1, 1.07, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        >
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9)_0%,transparent_62%)]" />
        </motion.div>

        {/* ── Connector lines + orbit ring (hairline, instrument-stroke) ── */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Dual orbit rings: outer at module radius, inner dashed scale ring */}
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="var(--color-slate-300)"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "50px 50px" }}
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 60, ease: "linear", repeat: Infinity }}
          >
            <circle
              cx="50"
              cy="50"
              r={RADIUS * 0.66}
              fill="none"
              stroke="var(--color-slate-300)"
              strokeWidth="0.5"
              strokeDasharray="1.5 2.5"
              opacity="0.35"
            />
          </motion.g>

          {ROLES.map((role, i) => {
            const { x, y, cos, sin } = polar(i);
            // Start at the edge of the center circle, end at the edge of the node.
            const x1 = 50 + cos * (CENTER_SIZE / 2);
            const y1 = 50 + sin * (CENTER_SIZE / 2);
            const x2 = x - cos * (NODE_SIZE / 2);
            const y2 = y - sin * (NODE_SIZE / 2);
            const isActive = hoveredId === role.id;

            return (
              <motion.g key={role.id}>
                <motion.line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? "var(--color-blue-500)" : LINE_COLOR}
                  strokeWidth={isActive ? 1.25 : 1}
                  strokeLinecap="round"
                  strokeOpacity={isActive ? 0.7 : hoveredId ? 0.12 : 0.3}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    ease: EASE,
                    delay: 0.2 + i * 0.08,
                  }}
                />
                {!reducedMotion && (
                  <motion.circle
                    r={isActive ? 1.3 : 1}
                    fill="var(--color-blue-500)"
                    initial={{ offsetDistance: "0%", opacity: isActive ? 0.9 : hoveredId ? 0.04 : 0.18 }}
                    animate={{ offsetDistance: "100%", opacity: isActive ? 0.9 : hoveredId ? 0.04 : 0.18 }}
                    transition={{
                      duration: isActive ? 0.55 : 2.2,
                      ease: "linear",
                      repeat: Infinity,
                      repeatDelay: isActive ? 0.15 : 0,
                      delay: isActive ? 0 : i * 0.18,
                    }}
                    style={{ offsetPath: `path("M ${isActive ? x2 : x1} ${isActive ? y2 : y1} L ${isActive ? x1 : x2} ${isActive ? y1 : y2}")` }}
                  />
                )}
              </motion.g>
            );
          })}
        </svg>

        {/* ── Center node: instrument gauge hub ── */}
        <div
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ width: "var(--center-size)", height: "var(--center-size)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            className="h-full w-full"
          >
            <HubFace inspecting={hoveredId !== null} />
          </motion.div>
        </div>

        {/* ── Module nodes: flat white, hairline border, blue only when active ── */}
        {ROLES.map((role, i) => {
          const { x, y } = polar(i);
          const isActive = hoveredId === role.id;
          const isDimmed = hoveredId !== null && !isActive;

          const nodeClasses = `flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-full border bg-white px-1 text-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isActive
              ? "-translate-y-0.5 scale-[1.02] border-blue-500 shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
              : "border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50`;

          return (
            <div
              key={role.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${isDimmed ? "opacity-40" : "opacity-100"}`}
              style={{ left: `${x}%`, top: `${y}%`, width: "var(--node-size)", height: "var(--node-size)" }}
              onMouseEnter={() => handleEnter(role.id)}
              onMouseLeave={handleLeave}
              onFocus={() => handleEnter(role.id)}
              onBlur={handleLeave}
            >
              <motion.div
                className="h-full w-full"
                initial={false}
                animate={
                  !reducedMotion
                    ? { y: [0, isActive ? -6 : -4, 0] }
                    : undefined
                }
                transition={{ duration: 4 + (i % 3) * 0.8, ease: "easeInOut", repeat: Infinity, delay: i * 0.35 }}
              >
              {role.href ? (
                <Link
                  href={role.href}
                  className={nodeClasses}
                  aria-label={`${role.name} — learn more`}
                >
                  <span className={`transition-colors duration-200 ${isActive ? "text-blue-600" : "text-slate-500"}`}>
                    {ROLE_ICONS[role.id]}
                  </span>
                  <span className={`text-xs font-medium leading-none tracking-wide transition-colors duration-200 md:text-[0.75rem] ${isActive ? "text-blue-700" : "text-slate-700"}`}>
                    {role.name}
                  </span>
                </Link>
              ) : (
                <button
                  type="button"
                  className={nodeClasses}
                  aria-label={`${role.name} — platform module`}
                >
                  <span className={`transition-colors duration-200 ${isActive ? "text-blue-600" : "text-slate-500"}`}>
                    {ROLE_ICONS[role.id]}
                  </span>
                  <span className={`text-xs font-medium leading-none tracking-wide transition-colors duration-200 md:text-[0.75rem] ${isActive ? "text-blue-700" : "text-slate-700"}`}>
                    {role.name}
                  </span>
                </button>
              )}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* ── Single stable detail panel below the radial (Double-Bezel per DESIGN.md §7) ── */}
      <div
        className="relative mx-auto mt-10 w-full max-w-xl"
        role="status"
        aria-live="polite"
      >
        <div className="rounded-2xl border border-slate-200 bg-slate-100/50 p-1">
          <div className="min-h-[7.5rem] rounded-xl bg-white p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              {activeRole ? (
                <RoleDetailPanel key={activeRole.id} role={activeRole} />
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="flex h-full w-full items-center justify-center text-sm text-slate-400"
                >
                  <span className="flex items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <motion.span
                        className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-60"
                        aria-hidden="true"
                        animate={reducedMotion ? undefined : { scale: [1, 2.2], opacity: [0.6, 0] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
                      />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-blue-500" />
                    </span>
                    Live network — hover a module to inspect its role.
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Mobile: 2-column grid, center card first, no absolute positioning ── */

function MobileRoleCard({ role }: { role: RoleInfo }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <p className="flex items-center gap-2 text-sm font-medium text-slate-900">
        <span className="text-slate-500">{ROLE_ICONS[role.id]}</span>
        {role.name}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{role.description}</p>
      <ul className="mt-2.5 space-y-1.5">
        {role.highlights.map((h) => (
          <li key={h} className="flex items-start gap-1.5 text-xs text-slate-600">
            <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileGrid() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-3 px-6 sm:gap-4 md:hidden">
      {/* Center hub appears first, spans the full grid width */}
      <div className="col-span-2 flex justify-center">
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-slate-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-slate-900">
            ClutchD
          </span>
          <span className="font-mono text-[0.4375rem] uppercase tracking-[0.18em] text-slate-400">
            Connected
          </span>
        </div>
      </div>

      {ROLES.map((role) => (
        <MobileRoleCard key={role.id} role={role} />
      ))}
    </div>
  );
}

/* ── Section ── */

export function EcosystemSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      {/* ── Title ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-[1200px] px-6"
      >
        <p className="mb-3 text-[0.6875rem] font-medium uppercase tracking-[0.15em] text-blue-600">
          The ecosystem
        </p>
        <h2 className="text-left text-[clamp(2rem,3.5vw,4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-slate-900">
          One platform. Every role.
        </h2>
        <p className="mt-4 max-w-md text-left text-base leading-relaxed text-slate-500">
          Every part of the automotive journey — connected through a single,
          unified system.
        </p>
      </motion.div>

      {/* ── Desktop / tablet: radial visualization ── */}
      <MotionConfig reducedMotion="user">
        <div className="relative mt-16 hidden md:block">
          <RadialVisualization />
        </div>

        {/* ── Mobile: responsive grid ── */}
        <MobileGrid />
      </MotionConfig>
    </section>
  );
}
