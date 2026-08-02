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
    id: "t3",
    name: "Anand T.",
    role: "Garage Owner",
    location: "Mumbai",
    quote:
      "We went from whiteboards and missed calls to a digital shop floor in three months. My team knows what to work on, inventory doesn't run out, and revenue is up 40%.",
    rating: 5,
  },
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

const wholesaleTiers = [
  { minQty: 10, maxQty: 49, discountPercent: 15, label: "Starter" },
  { minQty: 50, maxQty: 199, discountPercent: 25, label: "Volume" },
  { minQty: 200, maxQty: null, discountPercent: 40, label: "Enterprise" },
];

export const metadata: Metadata = {
  title: "For Garages — ClutchD",
  description:
    "Run your garage like a business with ClutchD. Team management, revenue analytics, inventory, appointment scheduling, and wholesale parts pricing.",
  openGraph: {
    title: "For Garages — ClutchD",
    description:
      "Run your garage like a business with ClutchD. Team management, revenue analytics, inventory, and wholesale parts.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function GaragesPage() {
  const role = roles.find((r) => r.id === "garage")!;
  const dashboard = dashboards.find((d) => d.roleId === "garage");

  const features = [
    {
      title: "Team Management",
      desc: "Assign roles, track performance, and manage your entire team from one dashboard. Role-based access keeps data secure.",
    },
    {
      title: "Revenue Analytics",
      desc: "See daily, weekly, and monthly revenue at a glance. Forecast trends and identify your most profitable services.",
    },
    {
      title: "Smart Scheduling",
      desc: "Auto-scheduling fills your calendar. Customers book online, and your team knows exactly what to work on.",
    },
    {
      title: "Inventory Management",
      desc: "Track parts stock in real time. Set low-stock alerts and auto-reorder from the marketplace at wholesale prices.",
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
              <span>Solutions / Garages</span>
            </nav>

            <div className="mt-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  For Garages
                </p>
                <h1 className="mt-3 font-display text-4xl italic text-text-primary md:text-5xl">
                  {role.headline}
                </h1>
                <p className="mt-4 text-lg text-text-secondary">
                  Your shop deserves better software. Manage your team, track
                  revenue, order parts at wholesale, and give every customer a
                  five-star experience.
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
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-surface-elevated" />
                    <div className="h-6 flex-1 rounded-full bg-surface-elevated" />
                  </div>
                  <div className="mb-4 h-24 rounded-lg border border-border-subtle bg-surface-elevated/50" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 rounded-lg bg-surface-elevated/30" />
                    <div className="h-12 rounded-lg bg-surface-elevated/30" />
                    <div className="h-12 rounded-lg bg-surface-elevated/30" />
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

      {/* FEATURES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Everything you need to run a modern garage.">
              Enterprise Tools for Your Shop
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {features.map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.08}>
                <GlassCard hover className="p-6">
                  <div className="mb-3 h-1 w-12 rounded-full bg-primary" />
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

      {/* WHOLESALE */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Save 15–40% on parts with wholesale pricing.">
              Wholesale Parts Marketplace
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {wholesaleTiers.map((tier, i) => (
              <StaggerReveal key={tier.label} delay={i * 0.08}>
                <GlassCard
                  className={`border-l-4 p-6 text-center ${
                    i === 1 ? "border-primary" : "border-primary/40"
                  }`}
                >
                  <p className="text-sm font-medium uppercase tracking-wider text-text-muted">
                    {tier.label}
                  </p>
                  <p className="mt-2 font-display text-5xl text-primary">
                    {tier.discountPercent}%
                  </p>
                  <p className="text-xs text-text-muted">OFF</p>
                  <p className="mt-4 text-sm text-text-secondary">
                    {tier.maxQty === null
                      ? `${tier.minQty}+ units`
                      : `${tier.minQty}–${tier.maxQty} units`}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>

          <StaggerReveal delay={0.2}>
            <div className="mt-12 text-center">
              <a
                href="/marketplace"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                Browse Wholesale Catalog
              </a>
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="See what other garage owners say.">
              Trusted by Shop Owners
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(2).map((t) => (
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
              Ready to transform your garage?
            </h2>
            <p className="mt-3 text-text-secondary">
              Join hundreds of shops already using ClutchD.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/garages"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Partner Your Garage
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                See Pro Plan
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
