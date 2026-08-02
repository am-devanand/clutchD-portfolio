import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { roles } from "@/data/roles";
import { dashboards } from "@/data/dashboards";
import { stats } from "@/data/stats";

const testimonials = [
  {
    id: "t1",
    name: "Rajesh K.",
    role: "Driver",
    location: "Bangalore",
    quote:
      "My car broke down on the highway at 11 PM. Within 20 minutes, a mechanic was there. I didn't have to negotiate, didn't have to worry about cash. ClutchD just worked.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Priya S.",
    role: "Mechanic",
    location: "Chennai",
    quote:
      "I used to spend hours quoting jobs on WhatsApp. Now my calendar fills itself, I get paid on time, and customers already trust me because of my rating. It changed my business.",
    rating: 5,
  },
];

export const metadata: Metadata = {
  title: "For Drivers — ClutchD",
  description:
    "Find a verified mechanic near you. Real-time tracking, transparent pricing, and secure payments. Get back on the road faster with ClutchD.",
  openGraph: {
    title: "For Drivers — ClutchD",
    description:
      "Find a verified mechanic near you. Real-time tracking, transparent pricing, and secure payments.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function CustomersPage() {
  const role = roles.find((r) => r.id === "driver")!;
  const dashboard = dashboards.find((d) => d.roleId === "driver");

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
              <span>Solutions / Drivers</span>
            </nav>

            <div className="mt-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  For Drivers
                </p>
                <h1 className="mt-3 font-display text-4xl italic text-text-primary md:text-5xl">
                  {role.headline}
                </h1>
                <p className="mt-4 text-lg text-text-secondary">
                  Breakdowns don&apos;t wait. Neither do we. Find a verified
                  professional, track their arrival in real time, and pay with
                  confidence — all from your phone.
                </p>
                <a
                  href="#cta"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
                >
                  {role.cta}
                </a>
              </div>

              {/* Mockup placeholder */}
              <div className="mt-10 lg:mt-0">
                <div className="rounded-glass border border-border-subtle bg-surface p-4 backdrop-blur-md">
                  <div className="mb-4 h-6 w-24 rounded-full bg-surface-elevated" />
                  <div className="flex gap-4">
                    <div className="w-1/3 space-y-2">
                      <div className="h-12 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                      <div className="h-12 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                      <div className="h-12 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                    </div>
                    <div className="w-2/3">
                      <div className="h-36 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                    </div>
                  </div>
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

      {/* BENEFITS */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Everything you need when your car needs help.">
              How ClutchD Helps Drivers
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {role.benefits.map((benefit, i) => (
              <StaggerReveal key={benefit} delay={i * 0.08}>
                <GlassCard hover className="flex items-start gap-4 p-6">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="font-display text-sm text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <div>
                    <p className="text-sm text-text-secondary">{benefit}</p>
                  </div>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="From breakdown to done in three steps.">
              How It Works
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Tell us what's wrong",
                desc: "Describe your issue, set your location, and choose a time. We match you with nearby verified professionals.",
              },
              {
                step: "02",
                title: "Watch it happen",
                desc: "Track your mechanic's arrival in real time. Get status updates from arrival to job completion.",
              },
              {
                step: "03",
                title: "Pay with confidence",
                desc: "Your payment is held in escrow. Release it only when you're satisfied. No cash. No surprises.",
              },
            ].map((item, i) => (
              <StaggerReveal key={item.step} delay={i * 0.1}>
                <GlassCard className="p-6 text-center">
                  <p className="font-display text-5xl text-primary/20">
                    {item.step}
                  </p>
                  <h3 className="mt-4 font-display text-xl text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-surface px-6 py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            {stats.map((stat, i) => (
              <StaggerReveal key={stat.label} delay={i * 0.06}>
                <GlassCard className="p-4 text-center">
                  <p className="font-display text-2xl text-primary">
                    {stat.prefix}
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Hear from drivers like you.">
              Trusted by Thousands
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 2).map((t) => (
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
        <section id="cta" className="bg-surface px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Ready to get back on the road?
            </h2>
            <p className="mt-3 text-text-secondary">
              Join thousands of drivers who trust ClutchD.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/customers"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Find a Mechanic
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                See Pricing
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
