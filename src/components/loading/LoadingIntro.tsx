"use client";

import { useState, useEffect } from "react";

export function LoadingIntro() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = prefersReduced ? 500 : 3500;
    const timer = setTimeout(() => setPhase("fading"), duration);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === "fading") {
      const timer = setTimeout(() => setPhase("hidden"), 400);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleDismiss = () => {
    if (phase === "visible") setPhase("fading");
  };

  if (phase === "hidden") return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex cursor-pointer flex-col items-center justify-center bg-white"
      style={{
        opacity: phase === "fading" ? 0 : 1,
        transition: "opacity 400ms ease-out",
      }}
      onClick={handleDismiss}
      role="presentation"
    >
      {/* ── Animated SVG Icon ── */}
      <div className="animate-logo-reveal mb-8 text-primary">
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-20 w-20 md:h-24 md:w-24"
        >
          {/* Outer ring glow */}
          <circle
            cx={60}
            cy={60}
            r={50}
            stroke="currentColor"
            strokeWidth={0.5}
            strokeOpacity={0.08}
            className="animate-pulse-ring"
          />

          {/* Outer ring */}
          <circle
            cx={60}
            cy={60}
            r={48}
            stroke="currentColor"
            strokeWidth={2}
            strokeOpacity={0.25}
            fill="none"
          />

          {/* Connection lines between nodes */}
          <line
            x1={60}
            y1={14}
            x2={99.6}
            y2={36}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />
          <line
            x1={99.6}
            y1={36}
            x2={99.6}
            y2={84}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />
          <line
            x1={99.6}
            y1={84}
            x2={60}
            y2={106}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />
          <line
            x1={60}
            y1={106}
            x2={20.4}
            y2={84}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />
          <line
            x1={20.4}
            y1={84}
            x2={20.4}
            y2={36}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />
          <line
            x1={20.4}
            y1={36}
            x2={60}
            y2={14}
            stroke="currentColor"
            strokeWidth={1}
            strokeOpacity={0.15}
          />

          {/* Node 1 — top */}
          <circle
            cx={60}
            cy={14}
            r={6}
            fill="currentColor"
            fillOpacity={0.12}
          />
          <circle
            cx={60}
            cy={14}
            r={3}
            fill="currentColor"
            fillOpacity={0.6}
          />

          {/* Node 2 — bottom-right */}
          <circle
            cx={99.6}
            cy={84}
            r={6}
            fill="currentColor"
            fillOpacity={0.12}
          />
          <circle
            cx={99.6}
            cy={84}
            r={3}
            fill="currentColor"
            fillOpacity={0.6}
          />

          {/* Node 3 — bottom-left */}
          <circle
            cx={20.4}
            cy={84}
            r={6}
            fill="currentColor"
            fillOpacity={0.12}
          />
          <circle
            cx={20.4}
            cy={84}
            r={3}
            fill="currentColor"
            fillOpacity={0.6}
          />

          {/* Center "C" monogram */}
          <path
            d="M72 42 C56 42, 48 50, 48 60 C48 70, 56 78, 72 78"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            fill="none"
            strokeOpacity={0.85}
          />
        </svg>
      </div>

      {/* ── Split-letter "ClutchD" ── */}
      <h1 className="flex overflow-hidden">
        {"ClutchD".split("").map((char, i) => (
          <span
            key={i}
            className="animate-letter-reveal text-[clamp(2rem,6vw,3.5rem)] font-bold tracking-tight text-text-primary"
            style={{ animationDelay: `${0.8 + i * 0.07}s` }}
            aria-hidden="true"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>

      {/* ── Tagline ── */}
      <p className="animate-tagline-fade mt-4 text-center text-base text-text-secondary md:text-lg">
        The connected operating system for automotive care.
      </p>

      {/* ── Progress Bar ── */}
      <div className="absolute bottom-16 left-1/2 w-48 -translate-x-1/2 overflow-hidden rounded-full bg-border-subtle md:w-64">
        <div
          className="animate-progress-fill h-1 rounded-full bg-primary"
          style={{ transformOrigin: "left" }}
        />
      </div>
    </div>
  );
}