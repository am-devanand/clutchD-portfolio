"use client";

import { motion } from "motion/react";
import Link from "next/link";

const EASE = [0.16, 1, 0.3, 1] as const;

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

/* ── Animation variants ── */

const contentVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },
};

/* ── Arrow Icon ── */

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M6 12L10 8L6 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Section ── */

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Subtle gradient atmosphere for visual depth */}
      <div
        className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37,99,235,0.04), transparent)",
        }}
        aria-hidden="true"
      />

      {/* India Map — right-side decorative graphic */}
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 flex w-1/2 select-none items-center justify-center opacity-[0.07]">
        <IndiaMapOutline className="h-4/5 w-auto max-w-[320px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="max-w-2xl"
        >
          <h2 className="text-balance text-3xl font-medium tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Ready to transform your{" "}
            <span className="text-slate-800">automotive business?</span>
          </h2>
          <p className="mb-10 mt-4 max-w-lg text-balance text-slate-500">
            Join thousands of mechanics, garages, and fleet operators already
            using ClutchD.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <Link
              href="/solutions/customers"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] hover:bg-blue-700 hover:shadow-md focus:ring-2 focus:ring-blue-500 active:scale-[0.98]"
            >
              Get Started
              <ArrowIcon />
            </Link>
            <Link
              href="mailto:sales@clutchd.com"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-blue-200 hover:text-blue-600 focus:ring-2 focus:ring-blue-500 active:scale-[0.98]"
            >
              Book a Demo
              <ArrowIcon />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
