"use client";

import Link from "next/link";
import { CarOutline } from "@/components/svg/CarOutline";
import { AmbientParticles } from "@/components/animations/AmbientParticles";
import {
  StaggerReveal,
  StaggerItem,
} from "@/components/animations/StaggerReveal";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] bg-background pt-24">
      {/* Ambient particle canvas overlay */}
      <AmbientParticles count={30} />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center">
        <StaggerReveal stagger={0.15}>
          <StaggerItem>
            <h1 className="font-display text-4xl italic text-primary md:text-6xl">
              ClutchD
              <CarOutline className="inline-block align-middle opacity-60 w-12 h-8" />
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary md:text-xl">
              The connected operating system for automotive care.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto mt-2 max-w-xl text-sm text-text-muted md:text-base">
              Book service, order parts, manage your shop — all in one place.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex items-center justify-center gap-4">
              <a
                href="/solutions/customers"
                className="inline-flex items-center justify-center gap-2 rounded-button font-medium transition-all duration-150 bg-primary text-white hover:bg-primary-dark active:scale-[0.98] px-8 py-3.5 text-base"
              >
                Get Started
              </a>
              <a
                href="/platform"
                className="inline-flex items-center justify-center gap-2 rounded-button font-medium transition-all duration-150 border border-border-default text-text-primary hover:border-primary hover:text-primary active:scale-[0.98] px-8 py-3.5 text-base"
              >
                See How It Works
              </a>
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>

      {/* Trust bar */}
      <p className="absolute bottom-8 left-0 right-0 text-center text-xs text-text-muted">
        Trusted by 2,500+ mechanics across 200+ cities in India
      </p>
    </section>
  );
}
