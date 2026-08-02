import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { FAQSection } from "@/components/sections/FAQSection";

const pricing = [
  {
    id: "free",
    name: "Free",
    description: "For drivers who want occasional service.",
    price: 0,
    interval: "month",
    popular: false,
    features: [
      "Find and book mechanics",
      "Real-time arrival tracking",
      "Secure payment escrow",
      "Service history",
      "Email support",
    ],
    cta: "Get Started — It's Free",
  },
  {
    id: "plus",
    name: "Plus",
    description: "For active drivers and independent mechanics.",
    price: 599,
    interval: "month",
    popular: true,
    features: [
      "Everything in Free",
      "Priority matching",
      "Extended service history",
      "Mechanic profile boost",
      "Instant payout (mechanics)",
      "Chat support",
    ],
    cta: "Start Plus",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For garages and growing fleets.",
    price: 1999,
    interval: "month",
    popular: false,
    features: [
      "Everything in Plus",
      "Team management",
      "Revenue analytics",
      "Inventory management",
      "Auto-reorder parts",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Contact Sales",
  },
];

export const metadata: Metadata = {
  title: "Pricing — ClutchD",
  description:
    "ClutchD pricing plans — Free, Plus, and Pro. Start free, upgrade when you need more. Transparent pricing with no hidden fees.",
  openGraph: {
    title: "Pricing — ClutchD",
    description:
      "ClutchD pricing plans — Free, Plus, and Pro. Start free, upgrade when you need more.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px] text-center">
            <nav className="mb-8 flex items-center justify-center gap-1 text-sm text-text-muted">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Pricing</span>
            </nav>

            <h1 className="font-display text-4xl italic text-text-primary md:text-5xl">
              Pricing That Grows With You
            </h1>
            <p className="mt-3 text-lg text-text-secondary">
              Start free. Upgrade when you need more. No hidden fees, no
              surprises.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* PLAN CARDS */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-8 md:grid-cols-3">
            {pricing.map((plan, i) => (
              <StaggerReveal key={plan.id} delay={i * 0.1}>
                <GlassCard
                  className={`relative flex flex-col p-8 ${
                    plan.popular
                      ? "border-primary/50 shadow-[0_0_30px_rgba(212,160,17,0.1)]"
                      : ""
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}

                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    {plan.name}
                  </p>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-4xl text-text-primary md:text-5xl">
                      ₹{plan.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-text-muted">/{plan.interval}</span>
                  </div>

                  <p className="mt-3 text-sm text-text-secondary">
                    {plan.description}
                  </p>

                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start">
                        <svg
                          className="mr-3 mt-0.5 h-4 w-4 shrink-0 text-primary"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M4 8L7 11L12 5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-sm text-text-secondary">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={
                      plan.id === "pro" ? "/solutions/garages" : "/solutions/customers"
                    }
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-button px-6 py-3 text-sm font-medium transition-all duration-150 active:scale-[0.98] ${
                      plan.popular
                        ? "bg-primary text-white hover:bg-primary-dark"
                        : "border border-border-default text-text-primary hover:border-primary hover:text-primary"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVENUE MODEL */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Simple, transparent pricing for every role.">
              How Pricing Works
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              {
                title: "Service Fee",
                desc: "15% platform fee on mechanic bookings. You see the full price before confirming.",
              },
              {
                title: "Marketplace",
                desc: "8–12% commission on parts sold through the marketplace. Free to browse.",
              },
              {
                title: "Garage SaaS",
                desc: "₹1,999/mo for garage management tools — team, inventory, scheduling, analytics.",
              },
              {
                title: "Fleet Plan",
                desc: "Custom pricing for fleets of 50+ vehicles. Includes analytics, support, API access.",
              },
            ].map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.08}>
                <GlassCard className="p-5 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA */}
      <StaggerReveal>
        <section className="bg-surface px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Ready to get started?
            </h2>
            <p className="mt-3 text-text-secondary">
              No credit card required. Free plan included.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/solutions/customers"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Get Started — It&apos;s Free
              </a>
              <a
                href="/solutions/garages"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                Talk to Sales
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
