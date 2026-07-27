"use client";

import { motion, useMotionValue, useTransform, useInView, animate } from "motion/react";
import { useRef, useEffect } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Animated stat counter ── */

function AnimatedStatValue({
  target,
  className,
}: {
  target: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);

  useEffect(() => {
    if (!isInView) return;
    count.set(0);
    const controls = animate(count, target, {
      duration: 1,
      ease: EASE,
    });
    return controls.stop;
  }, [isInView, target, count]);

  const formatted = useTransform(count, (v) => {
    const rounded = Math.round(v);
    return `${rounded.toLocaleString("en-IN")}+`;
  });

  return (
    <motion.span ref={ref} className={className}>
      {formatted}
    </motion.span>
  );
}

/* ── India Map Outline ── */

function IndiaMapOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 410 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 205 18
          C 220 12, 235 18, 250 16
          C 265 14, 275 24, 285 20
          C 295 16, 305 22, 312 28
          C 319 34, 326 28, 336 32
          C 346 36, 352 46, 362 42
          C 372 38, 380 50, 385 60
          C 390 70, 380 78, 388 86
          C 396 94, 400 84, 402 96
          C 404 108, 394 110, 398 122
          C 402 134, 396 140, 392 148
          C 388 156, 380 160, 382 170
          C 384 180, 390 188, 386 198
          C 382 208, 372 212, 376 222
          C 380 232, 386 242, 380 256
          C 374 270, 370 284, 374 298
          C 378 312, 376 326, 370 340
          C 364 354, 372 368, 368 382
          C 364 396, 356 410, 346 422
          C 336 434, 324 444, 314 450
          C 304 456, 296 454, 286 448
          C 276 442, 264 428, 254 418
          C 244 408, 240 394, 230 384
          C 220 374, 214 360, 206 350
          C 198 340, 190 326, 184 316
          C 178 306, 174 292, 170 282
          C 166 272, 160 258, 162 244
          C 164 230, 156 220, 152 206
          C 148 192, 142 178, 148 164
          C 154 150, 144 140, 140 128
          C 136 116, 130 102, 138 90
          C 146 78, 156 68, 168 58
          C 180 48, 190 32, 205 18 Z"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 370 75
          C 382 68, 394 74, 400 84
          C 406 94, 398 102, 390 96
          C 382 90, 386 78, 370 75 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 398 108
          C 406 104, 414 110, 412 120
          C 410 130, 402 126, 400 118
          C 398 110, 394 112, 398 108 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 210 30
          C 222 24, 232 30, 226 38
          C 220 46, 210 40, 210 30 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M 180 22
          C 190 16, 200 20, 196 28
          C 192 36, 182 30, 180 22 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ── Stats data ── */

const statHighlights = [
  { value: "10,000+", label: "Mechanics onboarded" },
  { value: "50,000+", label: "Services completed" },
  { value: "500+", label: "Fleet operators" },
] as const;

/* ── Section ── */

export function CompanySection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* ── Heading & Dateline ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h2 className="max-w-4xl text-balance text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-slate-900">
            The operating system for
            <br />
            <span className="text-slate-700">
              India&apos;s automotive industry.
            </span>
          </h2>

          {/* Dateline — editorial-style metadata row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.15em] text-slate-400">
            <span>Coimbatore, India</span>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span>Founded 2025</span>
          </div>
        </motion.div>

        {/* ── Two-column editorial body ── */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12 lg:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <p className="text-base leading-[1.8] text-slate-600">
              Every day, millions of vehicles across India need service,
              repairs, and maintenance. Yet the industry connecting drivers to
              mechanics has remained fragmented and offline — until now.
              ClutchD was founded in Coimbatore with a single mission: build
              the digital infrastructure that the automotive care industry
              deserves.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          >
            <p className="text-base leading-[1.8] text-slate-600">
              Today, our platform connects thousands of mechanics, garages, and
              fleet operators on a unified system — bringing transparency to
              pricing, reliability to scheduling, and trust to every
              transaction. We&apos;re creating an ecosystem where good service
              builds a great reputation, and every part of the industry works
              better together.
            </p>
          </motion.div>
        </div>

        {/* ── Stats Block with India Map watermark ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          className="relative mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:mt-20"
        >
          {/* Map watermark */}
          <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center opacity-[0.035]">
            <IndiaMapOutline className="h-3/5 w-auto max-w-[280px]" />
          </div>

          {/* Stats grid */}
          <div className="relative grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {statHighlights.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: 0.4 + i * 0.1,
                }}
                className="flex flex-col items-center px-6 py-10 text-center sm:py-12"
              >
                <AnimatedStatValue
                  target={parseInt(stat.value.replace(/[^0-9]/g, ""), 10)}
                  className="text-[clamp(2rem,3vw,3.25rem)] font-semibold tracking-tight text-blue-600"
                />
                <span className="mt-1.5 text-sm leading-snug text-slate-500">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Mission statement ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
          className="mx-auto mt-16 max-w-2xl text-center lg:mt-20"
        >
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-blue-600">
            Our Mission
          </p>
          <p className="mt-4 text-balance text-lg leading-relaxed text-slate-600">
            To build the most trusted, transparent, and efficient automotive
            care network — connecting every driver to the right mechanic,
            every garage to the right parts, and every fleet to the right
            insights.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
