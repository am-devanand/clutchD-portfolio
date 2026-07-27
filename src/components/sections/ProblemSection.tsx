"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

/* ── Inline SVG icons for each persona ── */

function SteeringWheelIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.5" />
      <line x1="12" y1="3" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="21" />
      <line x1="3" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="21" y2="12" />
    </svg>
  );
}

function WrenchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function TruckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 17h14" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="M5 17v-6h10l3 3.5V17" />
      <path d="M5 11V7a1 1 0 0 1 1-1h7l2 4" />
    </svg>
  );
}

/* ── Subtle connective arc linking the three personas ── */

function ConnectiveArc() {
  return (
    <svg
      viewBox="0 0 1200 400"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Flowing dashed arc – each S-curve segment passes through a card center */}
      <path
        d="M 0 200 C 133 40, 267 360, 400 200 C 533 40, 667 360, 800 200 C 933 40, 1067 360, 1200 200"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeDasharray="6 8"
        strokeOpacity={0.08}
        fill="none"
      />
      {/* Node dots at each intersection point */}
      <circle cx="200" cy="200" r="2.5" fill="#2563EB" fillOpacity={0.15} />
      <circle cx="600" cy="200" r="2.5" fill="#2563EB" fillOpacity={0.15} />
      <circle cx="1000" cy="200" r="2.5" fill="#2563EB" fillOpacity={0.15} />
    </svg>
  );
}

/* ── Pain point data ── */

const painPoints = [
  {
    initial: "D",
    title: "For Drivers",
    description:
      "Finding a trusted mechanic is a gamble. No pricing transparency. No ETA guarantees. No way to know if you\u2019re being overcharged.",
  },
  {
    initial: "M",
    title: "For Mechanics",
    description:
      "Good work doesn\u2019t guarantee good business. No reputation system. No reliable flow of customers. Payment collection is a constant headache.",
  },
  {
    initial: "F",
    title: "For Fleets & Garages",
    description:
      "Whiteboards and WhatsApp aren\u2019t enough. No unified view of operations. Inventory management is manual. Profitability is guesswork.",
  },
] as const;

/* ── Icon lookup ordered to match painPoints ── */

const personaIcons = [SteeringWheelIcon, WrenchIcon, TruckIcon] as const;

/* ── Hover transition constants ── */

const HOVER_EASE = "cubic-bezier(0.16,1,0.3,1)";

/* ── Section ── */

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 px-6 py-24 lg:py-32">
      {/* Subtle radial gradient overlay for depth (matching HeroSection pattern) */}
      <div
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(37,99,235,0.03), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Background connective arc */}
      <ConnectiveArc />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading subtitle="Car trouble shouldn\u2019t mean downtime. The automotive service industry is fragmented, opaque, and stressful for everyone involved.">
          The Problem
        </SectionHeading>

        <StaggerReveal stagger={0.12} className="mt-12">
          <div className="grid gap-6 md:grid-cols-3">
            {painPoints.map((point, index) => {
              const IconComponent = personaIcons[index];
              return (
                <StaggerItem key={point.title}>
                  {/* Double-bezel pattern (DESIGN.md §7):
                      Outer shell + inner core */}
                  <div
                    className="rounded-2xl border border-slate-200 bg-slate-100/50 p-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                  >
                    <div className="h-full rounded-xl bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                      <div className="flex h-full flex-col p-8">
                        {/* Icon area */}
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>

                        <h3 className="text-xl font-semibold text-slate-900">
                          {point.title}
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
