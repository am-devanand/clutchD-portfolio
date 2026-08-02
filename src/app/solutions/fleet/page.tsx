import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { roles } from "@/data/roles";
import { dashboards } from "@/data/dashboards";

const testimonials = [
  {
    id: "t4",
    name: "Sneha M.",
    role: "Fleet Manager",
    location: "Delhi",
    quote:
      "Managing 80 delivery vehicles used to mean spreadsheets, phone calls, and constant firefighting. Now I see costs per vehicle, schedule maintenance proactively, and my downtime dropped by half.",
    rating: 4,
  },
];

export const metadata: Metadata = {
  title: "For Fleets — ClutchD",
  description:
    "Manage your entire fleet from one dashboard. Real-time vehicle tracking, cost analytics, predictive maintenance, and driver management with ClutchD.",
  openGraph: {
    title: "For Fleets — ClutchD",
    description:
      "Manage your entire fleet from one dashboard. Real-time vehicle tracking, cost analytics, and predictive maintenance.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function FleetPage() {
  const role = roles.find((r) => r.id === "fleet")!;
  const dashboard = dashboards.find((d) => d.roleId === "fleet");

  const capabilities = [
    {
      title: "Live Vehicle Status",
      desc: "See the real-time status of every vehicle in your fleet. Know which ones are on the road, in service, or available.",
    },
    {
      title: "Cost Analytics",
      desc: "Track cost-per-mile and cost-per-vehicle with precision. Identify outliers, optimize routes, and reduce expenses.",
    },
    {
      title: "Predictive Maintenance",
      desc: "AI-powered alerts predict parts failure before it happens. Schedule proactively and reduce unplanned downtime.",
    },
    {
      title: "Driver Management",
      desc: "Assign vehicles, track driver performance, and manage schedules. Keep your fleet running smoothly.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <nav className="flex items-center gap-1 text-sm text-text-muted">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Solutions / Fleets</span>
            </nav>

            <div className="mt-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  For Fleets
                </p>
                <h1 className="mt-3 font-display text-4xl italic text-text-primary md:text-5xl">
                  {role.headline}
                </h1>
                <p className="mt-4 text-lg text-text-secondary">
                  Stop managing your fleet with spreadsheets and phone calls.
                  Get real-time visibility into every vehicle, every driver, and
                  every cost — from a single dashboard.
                </p>
                <a
                  href="#cta"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
                >
                  {role.cta}
                </a>
              </div>

              <div className="mt-10 lg:mt-0">
                <div className="rounded-glass border border-border-subtle bg-surface p-4 backdrop-blur-md">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-6 w-24 rounded-full bg-surface-elevated" />
                    <div className="ml-auto flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="h-2 w-2 rounded-full bg-surface-elevated"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-border-subtle bg-surface-elevated/30 p-2"
                      >
                        <div className="mb-1 h-3 w-3 rounded-full bg-blue-500/50" />
                        <div className="h-3 w-full rounded bg-surface-elevated" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 h-20 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                  {dashboard && (
                    <p className="mt-4 text-center font-display text-xl text-primary">
                      {dashboard.metric.value}
                      <span className="ml-2 text-xs text-text-muted">
                        {dashboard.metric.label}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </StaggerReveal>

      {/* CAPABILITIES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Designed for fleets of any size.">
              Fleet Management Capabilities
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {capabilities.map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.08}>
                <GlassCard hover className="p-6">
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <span className="font-display text-sm text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Real impact for fleet operators.">
              Why Fleets Choose ClutchD
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                value: "-52%",
                label: "Average downtime reduction",
                desc: "Predictive maintenance catches issues before they become breakdowns.",
              },
              {
                value: "+40%",
                label: "Revenue increase for partners",
                desc: "Optimized scheduling and reduced vehicle downtime means more revenue.",
              },
              {
                value: "1M+",
                label: "Kilometers tracked",
                desc: "Every route, every stop, every service event is logged and analyzable.",
              },
            ].map((metric, i) => (
              <StaggerReveal key={metric.label} delay={i * 0.1}>
                <GlassCard className="p-6 text-center">
                  <p className="font-display text-4xl text-primary md:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-text-primary">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    {metric.desc}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="See what fleet managers say.">
              From Fleet Operators
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 max-w-2xl mx-auto">
            {testimonials.filter((t) => t.role === "Fleet Manager").map((t) => (
              <StaggerReveal key={t.id} delay={0.1}>
                <TestimonialCard
                  name={t.name}
                  role={t.role}
                  location={t.location}
                  quote={t.quote}
                  rating={t.rating}
                />
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <StaggerReveal>
        <section id="cta" className="bg-background px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Ready to take control of your fleet?
            </h2>
            <p className="mt-3 text-text-secondary">
              From 5 vehicles to 500 — ClutchD scales with you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/fleet"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Start Fleet Plan
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                View Pricing
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
