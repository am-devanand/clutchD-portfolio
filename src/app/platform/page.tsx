import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { roles } from "@/data/roles";
import { dashboards } from "@/data/dashboards";
import { technology } from "@/data/technology";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Platform — ClutchD",
  description:
    "Explore the ClutchD platform — role-specific dashboards for drivers, mechanics, garages, and fleet operators.",
  openGraph: {
    title: "Platform — ClutchD",
    description:
      "Role-specific dashboards for drivers, mechanics, garages, and fleet operators. One platform for automotive care.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function PlatformPage() {
  return (
    <>
      {/* A. HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex items-center gap-1 text-sm text-text-muted">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Platform</span>
            </div>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              The ClutchD Platform
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              One operating system for everyone in automotive care.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* B. ROLE DASHBOARDS — heading */}
      <StaggerReveal>
        <section className="bg-surface px-6 py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading subtitle="Every perspective of the platform is built for the person using it.">
              Tailored to Your Role
            </SectionHeading>
          </div>
        </section>
      </StaggerReveal>

      {/* B. ROLE DASHBOARDS — individual role sections */}
      {roles.map((role, index) => {
        const dashboard = dashboards.find((d) => d.roleId === role.id);
        const bgClass = index % 2 === 0 ? "bg-background" : "bg-surface";

        return (
          <StaggerReveal key={role.id} delay={index * 0.05}>
          <section className={`px-6 ${bgClass}`}>
            <div className="mx-auto min-h-[50vh] md:min-h-[70vh] max-w-[1200px] py-24">
              <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
                {/* LEFT — Dashboard preview */}
                <div>
                  <BrowserFrame>
                    <div className="p-6">
                      {/* Wireframe header bar */}
                      <div className="mb-4 h-8 rounded-lg bg-surface-elevated" />

                      {/* Wireframe two-column layout */}
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Left stats column */}
                        <div className="w-full md:w-1/3 space-y-3">
                          <div className="h-16 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                          <div className="h-16 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                          <div className="h-16 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                        </div>

                        {/* Right content area */}
                        <div className="w-full md:w-2/3">
                          <div className="h-48 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                        </div>
                      </div>

                      {/* Metric display inside frame */}
                      {dashboard && (
                        <div className="mt-4 text-center">
                          <span className="font-display text-xl text-primary">
                            {dashboard.metric.value}
                          </span>
                          <span className="ml-2 text-xs text-text-muted">
                            {dashboard.metric.label}
                          </span>
                        </div>
                      )}
                    </div>
                  </BrowserFrame>
                </div>

                {/* RIGHT — Content */}
                <div className="mt-10 lg:mt-0">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">
                    {dashboard?.roleLabel ?? role.label}
                  </p>

                  <h3 className="font-display text-2xl italic text-text-primary md:text-3xl">
                    {dashboard?.headline}
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {(dashboard?.features ?? []).map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="mr-3 mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span className="text-sm text-text-secondary">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {dashboard && (
                    <GlassCard className="mt-8 inline-flex flex-col p-4">
                      <span className="font-display text-2xl text-primary">
                        {dashboard.metric.value}
                      </span>
                      <span className="text-xs text-text-muted">
                        {dashboard.metric.label}
                      </span>
                    </GlassCard>
                  )}
                </div>
              </div>
            </div>
          </section>
          </StaggerReveal>
        );
      })}

      {/* Transition block */}
      <div className="bg-surface px-6">
        <p className="py-12 text-center font-display text-3xl italic text-primary">
          Built for every workflow
        </p>
      </div>

      {/* C. TECHNOLOGY */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="The infrastructure powering real-time automotive care.">
              Under the Hood
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {technology.map((tech, i) => (
              <StaggerReveal key={tech.id} delay={i * 0.08}>
              <GlassCard hover className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <div className="h-4 w-4 rotate-45 border border-primary" />
                </div>
                <h3 className="font-display text-lg text-text-primary">
                  {tech.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {tech.description}
                </p>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* D. CTA */}
      <StaggerReveal>
      <section className="bg-surface px-6 py-20 text-left">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-3 text-text-secondary">
            Choose your role and see what ClutchD can do for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {roles.map((role) => (
              <a
                key={role.id}
                href={"/solutions/" + role.id}
                className="rounded-button border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-text-primary backdrop-blur-md transition-all duration-150 hover:bg-white/10 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {role.label}
              </a>
            ))}
          </div>
        </div>
      </section>
      </StaggerReveal>
    </>
  );
}
