"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";
import { dashboards } from "@/data/dashboards";

function DashboardMockup() {
  return (
    <div className="p-5">
      {/* Header bar */}
      <div className="mb-3 h-8 rounded-lg bg-slate-100" />

      {/* Two-column dashboard layout */}
      <div className="flex gap-3">
        {/* Left column — stat boxes */}
        <div className="flex w-1/3 flex-col gap-3">
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-slate-100/50 p-3">
            <div className="h-2 w-12 rounded bg-slate-200/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-slate-100/50 p-3">
            <div className="h-2 w-12 rounded bg-slate-200/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
          <div className="flex h-20 flex-col justify-between rounded-lg border border-border-subtle bg-slate-100/50 p-3">
            <div className="h-2 w-12 rounded bg-slate-200/30" />
            <div className="h-4 w-16 rounded bg-primary/30" />
          </div>
        </div>

        {/* Right column — main content area */}
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex h-8 items-center gap-2 rounded-lg border border-border-subtle bg-slate-100/50 px-3">
            <div className="h-2 w-20 rounded bg-slate-200/20" />
          </div>
          <div className="flex-1 rounded-lg border border-border-subtle bg-slate-100/50 p-4">
            <div className="mb-3 h-2 w-24 rounded bg-slate-200/20" />
            <div className="flex flex-col gap-2">
              <div className="h-2 w-full rounded bg-slate-200/10" />
              <div className="h-2 w-3/4 rounded bg-slate-200/10" />
              <div className="h-2 w-1/2 rounded bg-slate-200/10" />
            </div>
            <div className="mt-4 flex gap-2">
              <div className="h-16 flex-1 rounded-lg border border-border-subtle bg-slate-100/30 p-2">
                <div className="h-2 w-12 rounded bg-slate-200/20" />
              </div>
              <div className="h-16 flex-1 rounded-lg border border-border-subtle bg-slate-100/30 p-2">
                <div className="h-2 w-12 rounded bg-slate-200/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardShowcaseSection() {
  const featured = [dashboards[0], dashboards[1]];

  return (
    <section className="bg-white px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <StaggerReveal>
          <StaggerItem>
            <SectionHeading subtitle="Every role gets a dashboard designed for how they work.">
              One Platform, Four Perspectives
            </SectionHeading>
          </StaggerItem>
        </StaggerReveal>

        <div className="mt-16 flex flex-col gap-24">
          {featured.map((dashboard, index) => (
            <StaggerReveal key={dashboard.roleId}>
              <StaggerItem>
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  {/* Text content */}
                  <div
                    className={`flex flex-col ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <p className="text-sm font-medium uppercase tracking-wider text-primary">
                      {dashboard.roleLabel}
                    </p>
                    <h3 className="mt-2 text-3xl font-semibold text-slate-900">
                      {dashboard.headline}
                    </h3>

                    <ul className="mt-6 flex flex-col gap-3">
                      {dashboard.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-slate-600"
                        >
                          <span className="mt-0.5 shrink-0 text-primary">
                            &#10003;
                          </span>
                          <span className="text-sm leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-lg border border-border-subtle bg-slate-50 px-4 py-3">
                      <p className="text-xs text-slate-400">
                        {dashboard.metric.label}
                      </p>
                      <p className="text-2xl font-semibold text-primary">
                        {dashboard.metric.value}
                      </p>
                    </div>
                  </div>

                  {/* BrowserFrame */}
                  <div
                    className={`${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <BrowserFrame>
                      <DashboardMockup />
                    </BrowserFrame>
                  </div>
                </div>
              </StaggerItem>
            </StaggerReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <StaggerReveal>
          <StaggerItem>
            <div className="mt-16 text-center">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-6 py-3 text-sm text-primary transition-all duration-300 hover:border-primary/60 hover:bg-blue-50 hover:shadow-[0_0_24px_rgba(37,99,235,0.12)]"
              >
                See all dashboards
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
