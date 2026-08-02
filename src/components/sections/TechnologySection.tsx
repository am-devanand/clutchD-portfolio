"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { technology } from "@/data/technology";
import { EASE } from "@/lib/motion";

// ── Category definitions ──

interface CategoryDef {
  id: string;
  label: string;
  color: string;
  tags: string[];
}

const CATEGORIES: Record<string, CategoryDef> = {
  geospatial: {
    id: "geospatial",
    label: "Geospatial Intelligence",
    color: "var(--color-green-500)",
    tags: ["PostGIS", "PostgreSQL", "RTK Query"],
  },
  realtime: {
    id: "realtime",
    label: "Real-Time Infrastructure",
    color: "var(--color-blue-500)",
    tags: ["WebSocket", "Event Bus", "Redis Pub/Sub"],
  },
  security: {
    id: "security",
    label: "Financial Security",
    color: "var(--color-violet-500)",
    tags: ["PCI DSS L1", "AES-256", "Escrow Contract"],
  },
  commerce: {
    id: "commerce",
    label: "Commerce Engine",
    color: "var(--color-amber-500)",
    tags: ["GraphQL", "Inventory API", "Supplier Gateway"],
  },
};

const STACK_ITEMS = [
  { category: CATEGORIES.geospatial, feature: technology.find((t) => t.id === "postgis")! },
  { category: CATEGORIES.realtime, feature: technology.find((t) => t.id === "websockets")! },
  { category: CATEGORIES.security, feature: technology.find((t) => t.id === "escrow")! },
  { category: CATEGORIES.commerce, feature: technology.find((t) => t.id === "marketplace")! },
];

// ── Inline SVG Icons per category ──

function IconMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function IconSignal({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18.364 5.636a9 9 0 010 12.728M15.536 8.464a5 5 0 010 7.072" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  );
}

function IconShield({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function IconGrid({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

const CATEGORY_ICONS: Record<string, typeof IconMap> = {
  geospatial: IconMap,
  realtime: IconSignal,
  security: IconShield,
  commerce: IconGrid,
};

// ── Progress bar at the top of the section ──

function SectionProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="absolute inset-x-0 top-0 h-0.5 bg-slate-100">
      <motion.div
        className="relative h-full origin-left"
        style={{ scaleX, background: "linear-gradient(90deg, var(--color-green-500), var(--color-blue-500), var(--color-violet-500), var(--color-amber-500))" }}
      >
        {/* Glow at the leading edge */}
        <motion.div
          className="absolute -right-1 -top-[3px] h-2 w-4 rounded-full"
          style={{
            background: "var(--color-amber-500)",
            filter: "blur(4px)",
            opacity: 0.6,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
        />
      </motion.div>
    </div>
  );
}

// ── Stack Tier ──

function StackTier({
  category,
  feature,
  index,
}: {
  category: CategoryDef;
  feature: (typeof technology)[number];
  index: number;
}) {
  const IconComponent = CATEGORY_ICONS[category.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.12 }}
      className="group relative"
    >
      {/* Accent bar on the left edge */}
      <div
        className="absolute left-0 top-0 h-full w-[3px] rounded-r transition-all duration-500 group-hover:w-1"
        style={{ backgroundColor: category.color }}
      />

      {/* Main content */}
      <div className="ml-6 border-b border-slate-100 pb-10 pt-6 last:border-b-0 md:ml-8">
        <div className="grid gap-4 md:grid-cols-[140px_1fr] md:gap-10 lg:grid-cols-[160px_1fr]">
          {/* ── Left column: level + category ── */}
          <div className="flex items-start gap-3 md:flex-col md:gap-2">
            {/* Level number */}
            <span className="font-mono text-xs font-medium tracking-[0.15em] text-slate-300">
              TIER {String(index + 1).padStart(2, "0")}
            </span>

            {/* Category icon + label */}
            <div
              className="flex items-center gap-2 md:mt-1"
              style={{ color: category.color }}
            >
              <IconComponent className="h-4 w-4 shrink-0 md:h-5 md:w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider md:text-sm">
                {category.label}
              </span>
            </div>
          </div>

          {/* ── Right column: title + description + tags ── */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 md:text-xl">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-500">
              {feature.description}
            </p>

            {/* Tech tag pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {category.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-[0.6875rem] font-medium leading-relaxed transition-all duration-200 hover:-translate-y-px hover:shadow-sm"
                  style={{
                    borderColor: `${category.color}20`,
                    color: category.color,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated dash line connector to next tier */}
      <motion.div
        className="absolute bottom-0 left-1 h-4 w-px md:left-2"
        style={{ backgroundColor: `${category.color}30` }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: EASE, delay: index * 0.12 + 0.3 }}
      />
    </motion.div>
  );
}

// ── Section ──

export function TechnologySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Progress bar */}
      <SectionProgress />

      <div className="relative mx-auto max-w-[1200px] px-6">
        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-left"
        >
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            Technology
          </p>
          <h2 className="text-[clamp(2rem,3.5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-slate-900">
            Under the Hood
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
            The infrastructure stack powering real-time automotive care
            across India.
          </p>
        </motion.div>

        {/* ── Stack Diagram ── */}
        <div className="relative mx-auto mt-16 max-w-3xl lg:mt-20">
          {/* Vertical spine line ── colored gradient that traces through */}
          <motion.div
            className="absolute left-1 top-0 h-full w-px bg-gradient-to-b from-emerald-400 via-blue-400 via-violet-400 to-amber-400 opacity-30 md:left-2"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 0.3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{ transformOrigin: "top" }}
          />

          {STACK_ITEMS.map((item, i) => (
            <StackTier
              key={item.category.id}
              category={item.category}
              feature={item.feature}
              index={i}
            />
          ))}
        </div>

        {/* ── Bottom decorative label ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.8 }}
          className="mt-10 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-slate-300">
            ⚡ Full-stack · Real-time · Secure
          </span>
        </motion.div>
      </div>
    </section>
  );
}
