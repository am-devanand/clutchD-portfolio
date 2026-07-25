"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabBar } from "@/components/ui/TabBar";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { roles } from "@/data/roles";

const roleTabs = roles.map((r) => ({ id: r.id, label: r.label }));

function DashboardMockup() {
  return (
    <div className="p-5">
      {/* Header bar */}
      <div className="mb-3 h-8 rounded-lg bg-surface-elevated" />

      {/* Two-column dashboard layout */}
      <div className="flex gap-3">
        {/* Left column — stat boxes */}
        <div className="flex w-1/3 flex-col gap-3">
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
            <div className="h-2 w-12 rounded bg-text-muted/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
            <div className="h-2 w-12 rounded bg-text-muted/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
            <div className="h-2 w-12 rounded bg-text-muted/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
        </div>

        {/* Right column — main content area */}
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex h-8 items-center gap-2 rounded-lg border border-border-subtle bg-surface-elevated/50 px-3">
            <div className="h-2 w-20 rounded bg-text-muted/20" />
          </div>
          <div className="flex-1 rounded-lg border border-border-subtle bg-surface-elevated/50 p-4">
            <div className="mb-3 h-2 w-24 rounded bg-text-muted/20" />
            <div className="flex flex-col gap-2">
              <div className="h-2 w-full rounded bg-text-muted/10" />
              <div className="h-2 w-3/4 rounded bg-text-muted/10" />
              <div className="h-2 w-1/2 rounded bg-text-muted/10" />
            </div>
            <div className="mt-4 flex gap-2">
              <div className="h-16 flex-1 rounded-lg border border-border-subtle bg-surface-elevated/30 p-2">
                <div className="h-2 w-12 rounded bg-text-muted/20" />
              </div>
              <div className="h-16 flex-1 rounded-lg border border-border-subtle bg-surface-elevated/30 p-2">
                <div className="h-2 w-12 rounded bg-text-muted/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcaseSection() {
  const [selectedRole, setSelectedRole] = useState("driver");
  const role = roles.find((r) => r.id === selectedRole);

  return (
    <section className="bg-background px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading subtitle="Every role sees exactly what they need — no more, no less.">
          One platform, four perspectives
        </SectionHeading>

        {/* Role tabs */}
        <div className="mt-12 flex justify-center">
          <TabBar
            tabs={roleTabs}
            active={selectedRole}
            onChange={setSelectedRole}
          />
        </div>

        {/* Content grid */}
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* LEFT — BrowserFrame with dashboard mockup */}
          <motion.div
            key={selectedRole}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <BrowserFrame>
              <DashboardMockup />
            </BrowserFrame>
          </motion.div>

          {/* RIGHT — Role details */}
          <motion.div
            key={`details-${selectedRole}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            {role && (
              <>
                <p className="text-sm font-medium uppercase tracking-wider text-primary">
                  {role.label}
                </p>
                <h3 className="mt-2 font-display text-3xl italic text-text-primary">
                  {role.headline}
                </h3>

                <ul className="mt-6 flex flex-col gap-3">
                  {role.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <span className="mt-0.5 shrink-0 text-primary">&#10003;</span>
                      <span className="text-sm leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`/solutions/${role.id}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  {role.cta}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
