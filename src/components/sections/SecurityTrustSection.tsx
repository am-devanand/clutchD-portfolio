"use client";

import { motion } from "motion/react";
import { EASE } from "@/lib/motion";

/* ── Trust Pillars ── */

const trustPillars = [
  {
    title: "AES-256 Encryption",
    description:
      "All data encrypted at rest and in transit using AES-256 and TLS 1.3 protocols — the same standards trusted by financial institutions.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
        <circle cx="12" cy="13" r="2" />
        <rect x="10" y="12" width="4" height="6" rx="1" />
        <line x1="12" y1="16" x2="12" y2="18" />
      </svg>
    ),
  },
  {
    title: "SOC 2 Type II Compliant",
    description:
      "We undergo annual SOC 2 audits to verify our controls meet the highest standards for security, availability, and confidentiality.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Data Privacy & Compliance",
    description:
      "GDPR and CCPA compliant. Your data remains yours — we never share or sell customer information to third parties.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "99.99% Uptime SLA",
    description:
      "Multi-region infrastructure with automatic failover, real-time monitoring, and 24/7 engineering response.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
        <path d="M12 3v3" />
      </svg>
    ),
  },
  {
    title: "PCI-Compliant Payments",
    description:
      "All payments processed through PCI Level 1 compliant providers with full tokenization — we never store raw card data.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <rect x="14" y="12" width="6" height="4" rx="1" fill="currentColor" fillOpacity="0.15" />
      </svg>
    ),
  },
];

/* ── Decorative Security Graphic ── */

const RADIAL_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const RING_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function SecurityGraphic() {
  return (
    <svg viewBox="0 0 500 500" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="dotGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="0.8" fill="var(--color-slate-200)" opacity="0.5" />
        </pattern>
      </defs>

      {/* Background dot grid */}
      <rect width="500" height="500" fill="url(#dotGrid)" />

      {/* Corner brackets */}
      <path
        d="M60 60 L60 40 Q60 35 65 35 L85 35"
        stroke="var(--color-slate-300)"
        strokeWidth="0.5"
        fill="none"
      />
      <path
        d="M440 60 L440 40 Q440 35 435 35 L415 35"
        stroke="var(--color-slate-300)"
        strokeWidth="0.5"
        fill="none"
      />
      <path
        d="M60 440 L60 460 Q60 465 65 465 L85 465"
        stroke="var(--color-slate-300)"
        strokeWidth="0.5"
        fill="none"
      />
      <path
        d="M440 440 L440 460 Q440 465 435 465 L415 465"
        stroke="var(--color-slate-300)"
        strokeWidth="0.5"
        fill="none"
      />

      {/* Concentric rings */}
      <circle
        cx="250"
        cy="250"
        r="215"
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        fill="none"
      />
      <circle
        cx="250"
        cy="250"
        r="175"
        stroke="var(--color-slate-200)"
        strokeWidth="0.5"
        strokeDasharray="6 4"
        fill="none"
      />
      <circle
        cx="250"
        cy="250"
        r="145"
        stroke="var(--color-slate-100)"
        strokeWidth="1"
        fill="none"
      />

      {/* Radial lines from center */}
      {RADIAL_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.round((250 + Math.cos(rad) * 175) * 100) / 100;
        const y = Math.round((250 + Math.sin(rad) * 175) * 100) / 100;
        return (
          <line
            key={`radial-${angle}`}
            x1="250"
            y1="250"
            x2={x}
            y2={y}
            stroke="var(--color-slate-100)"
            strokeWidth="0.3"
          />
        );
      })}

      {/* Dot ring at 30° intervals */}
      {RING_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.round((250 + Math.cos(rad) * 145) * 100) / 100;
        const y = Math.round((250 + Math.sin(rad) * 145) * 100) / 100;
        return (
          <circle key={`ring-dot-${angle}`} cx={x} cy={y} r="2" fill="var(--color-blue-300)" />
        );
      })}

      {/* Horizontal scan lines */}
      <line
        x1="135"
        y1="180"
        x2="365"
        y2="180"
        stroke="var(--color-blue-100)"
        strokeWidth="0.5"
      />
      <line
        x1="135"
        y1="320"
        x2="365"
        y2="320"
        stroke="var(--color-blue-100)"
        strokeWidth="0.5"
      />

      {/* Shield shape */}
      <path
        d="M250 100 L355 160 V270 Q355 345 250 405 Q145 345 145 270 V160 L250 100Z"
        stroke="var(--color-blue-600)"
        strokeWidth="1"
        fill="rgba(37,99,235,0.015)"
      />

      {/* Inner shield outline */}
      <path
        d="M250 125 L330 172 V260 Q330 322 250 370 Q170 322 170 260 V172 L250 125Z"
        stroke="var(--color-blue-200)"
        strokeWidth="0.5"
        fill="none"
      />

      {/* Keyhole */}
      <circle
        cx="250"
        cy="235"
        r="13"
        stroke="var(--color-blue-600)"
        strokeWidth="1"
        fill="rgba(37,99,235,0.03)"
      />
      <rect
        x="247"
        y="246"
        width="6"
        height="15"
        rx="2"
        stroke="var(--color-blue-600)"
        strokeWidth="1"
        fill="rgba(37,99,235,0.03)"
      />

      {/* Accent dots at compass points */}
      <circle cx="250" cy="28" r="3" fill="var(--color-blue-600)" opacity="0.35" />
      <circle cx="250" cy="472" r="3" fill="var(--color-blue-600)" opacity="0.35" />
      <circle cx="28" cy="250" r="3" fill="var(--color-blue-600)" opacity="0.35" />
      <circle cx="472" cy="250" r="3" fill="var(--color-blue-600)" opacity="0.35" />

      {/* Diagonal dashed guide lines */}
      {[
        [75, 75],
        [425, 75],
        [75, 425],
        [425, 425],
      ].map(([x, y], i) => (
        <line
          key={`diag-${i}`}
          x1={x}
          y1={y}
          x2="250"
          y2="250"
          stroke="var(--color-slate-100)"
          strokeWidth="0.3"
          strokeDasharray="3 3"
        />
      ))}
    </svg>
  );
}

/* ── Section Component ── */

export function SecurityTrustSection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left Column — Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-blue-600">
              Security & Trust
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 lg:text-5xl">
              Enterprise-Grade
              <br />
              Security
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-500">
              Your data and your customers&apos; trust are our priority. We
              follow the highest industry standards to keep everything secure.
            </p>

            <div className="mt-12 space-y-8">
              {trustPillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: EASE,
                    delay: 0.1 * i,
                  }}
                  className="group flex gap-4"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors duration-200 group-hover:border-blue-200">
                    {pillar.icon}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Decorative Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative hidden aspect-square w-full max-w-lg lg:block"
          >
            <SecurityGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
