"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { SchematicMesh } from "@/components/svg/SchematicMesh";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

export function CTASection() {
  return (
    <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-background">
      {/* SchematicMesh background */}
      <div className="pointer-events-none absolute inset-0 select-none text-primary opacity-[0.08]">
        <SchematicMesh className="h-full w-full" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative flex h-full items-center justify-center">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <StaggerReveal>
            <StaggerItem>
              <h2 className="font-display text-4xl italic leading-tight tracking-tight text-text-primary md:text-5xl">
                Ready to transform your automotive care?
              </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="mx-auto mt-4 max-w-xl text-base text-text-secondary md:text-lg">
                Join the network that&apos;s redefining how India takes care of
                its vehicles.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/solutions/customers"
                  className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  Find a Mechanic
                </Link>

                <Link
                  href="/solutions/garages"
                  className="inline-flex items-center justify-center gap-2 rounded-button border border-white/10 bg-white/5 px-8 py-3.5 text-base font-medium text-text-primary backdrop-blur-md transition-all duration-150 hover:bg-white/10 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  Partner With Us
                </Link>
              </div>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-6 text-sm text-text-muted">
                No credit card required. Free to join.
              </p>
            </StaggerItem>
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
