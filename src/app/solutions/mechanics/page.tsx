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
    id: "t2",
    name: "Priya S.",
    role: "Mechanic",
    location: "Chennai",
    quote:
      "I used to spend hours quoting jobs on WhatsApp. Now my calendar fills itself, I get paid on time, and customers already trust me because of my rating. It changed my business.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Anand T.",
    role: "Garage Owner",
    location: "Mumbai",
    quote:
      "We went from whiteboards and missed calls to a digital shop floor in three months. My team knows what to work on, inventory doesn't run out, and revenue is up 40%.",
    rating: 5,
  },
];

export const metadata: Metadata = {
  title: "For Mechanics — ClutchD",
  description:
    "Join ClutchD as a mechanic. Get matched with customers, set your own schedule, and get paid faster. Your phone is your workshop.",
  openGraph: {
    title: "For Mechanics — ClutchD",
    description:
      "Join ClutchD as a mechanic. Get matched with customers, set your own schedule, and get paid faster.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function MechanicsPage() {
  const role = roles.find((r) => r.id === "mechanic")!;
  const dashboard = dashboards.find((d) => d.roleId === "mechanic");

  const benefits = [
    {
      title: "Control your schedule",
      desc: "Accept or decline jobs based on your availability. You decide when and where you work.",
    },
    {
      title: "Build your reputation",
      desc: "Every completed job earns a rating. Great service means more visibility and more requests.",
    },
    {
      title: "Get paid instantly",
      desc: "With Plus and Pro plans, earnings are settled instantly to your bank account. No waiting.",
    },
    {
      title: "Grow your business",
      desc: "Access analytics, customer insights, and tools to turn one-time clients into regulars.",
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
              <span>Solutions / Mechanics</span>
            </nav>

            <div className="mt-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  For Mechanics
                </p>
                <h1 className="mt-3 font-display text-4xl italic text-text-primary md:text-5xl">
                  {role.headline}
                </h1>
                <p className="mt-4 text-lg text-text-secondary">
                  You fix cars. We fix everything else. Get matched with
                  customers, set your own rates, and get paid faster — all from
                  one app.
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
                  <div className="mb-4 flex items-center justify-between">
                    <div className="h-6 w-24 rounded-full bg-surface-elevated" />
                    <div className="h-6 w-16 rounded-full bg-primary/20" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
                      <div className="h-4 w-32 rounded bg-surface-elevated" />
                      <div className="h-4 w-12 rounded bg-primary/30" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
                      <div className="h-4 w-28 rounded bg-surface-elevated" />
                      <div className="h-4 w-12 rounded bg-primary/30" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated/50 p-3">
                      <div className="h-4 w-36 rounded bg-surface-elevated" />
                      <div className="h-4 w-12 rounded bg-primary/30" />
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
            <SectionHeading subtitle="Built by mechanics, for mechanics.">
              Why Join ClutchD?
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {benefits.map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.08}>
                <GlassCard hover className="p-6">
                  <p className="font-display text-lg text-text-primary">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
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
            <SectionHeading subtitle="Start earning in three simple steps.">
              How It Works
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Sign up & get verified",
                desc: "Create your profile, list your expertise and service areas, and complete our multi-step verification process.",
              },
              {
                step: "02",
                title: "Receive job requests",
                desc: "Get matched with customers near you. Accept the jobs that fit your schedule and expertise.",
              },
              {
                step: "03",
                title: "Complete & get paid",
                desc: "Fix the issue, confirm completion, and get paid — instantly with Plus and Pro plans.",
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
            <SectionHeading subtitle="Hear from mechanics on the platform.">
              From Mechanics Like You
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.slice(1, 3).map((t) => (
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
              Ready to grow your business?
            </h2>
            <p className="mt-3 text-text-secondary">
              Join the network of verified mechanics earning more.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/mechanics"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Join as a Mechanic
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                See Plans
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
