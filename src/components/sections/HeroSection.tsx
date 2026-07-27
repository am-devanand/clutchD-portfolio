"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Dashboard, type DashboardView } from "@/components/dashboard/Dashboard";

const VIEWS: DashboardView[] = ["driver", "mechanic", "garage", "fleet"];

export function HeroSection() {
  const [viewIndex, setViewIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Auto-demo: cycle through dashboard views every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setViewIndex((prev) => (prev + 1) % VIEWS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Fade scroll indicator after user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-white">
      {/* Dashboard fills the hero as the primary visual */}
      <div className="absolute inset-0 p-4 sm:p-6 lg:p-10">
        <Dashboard view={VIEWS[viewIndex]} className="!h-full w-full" />
      </div>

      {/* Brand label — top-left */}
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2 sm:left-6 sm:top-6 lg:left-10 lg:top-10">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        <span className="text-sm font-medium text-slate-500">ClutchD</span>
      </div>

      {/* Headline + CTA — lower-left quadrant, overlaid on dashboard */}
      <div className="absolute bottom-12 left-4 z-10 sm:bottom-16 sm:left-6 lg:bottom-20 lg:left-10">
        <h1 className="animate-fade-in-up max-w-xl text-balance text-[clamp(3rem,5vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-slate-900">
          The connected operating system for automotive care.
        </h1>
        <Link
          href="/platform"
          className="group relative mt-6 inline-block text-sm text-slate-500 transition-colors hover:text-slate-900"
        >
          Explore the platform
          <span className="absolute -bottom-0.5 left-0 block h-px w-0 bg-slate-900 transition-all duration-300 group-hover:w-full" />
        </Link>
      </div>

      {/* Scroll indicator — bottom center, fades on scroll */}
      <div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 transition-opacity duration-500"
        style={{ opacity: scrolled ? 0 : 1 }}
      >
        <div className="flex flex-col items-center">
          <div className="relative h-12 w-px bg-slate-200">
            <div className="absolute left-1/2 top-0 -translate-x-1/2">
              <div className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
