import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Safety — ClutchD",
  description:
    "ClutchD is built on trust. Learn about our mechanic verification process, secure payment escrow, and safety standards that keep everyone protected.",
  openGraph: {
    title: "Safety — ClutchD",
    description:
      "ClutchD is built on trust. Learn about our mechanic verification, secure payments, and safety standards.",
    siteName: "ClutchD",
    type: "website",
  },
};

const safetyItems = [
  {
    title: "Multi-Step Mechanic Verification",
    desc: "Every professional on ClutchD undergoes identity verification, credential validation, in-person interview, and a probationary period with customer ratings.",
  },
  {
    title: "Secure Payment Escrow",
    desc: "Your money is held in a PCI-compliant escrow account until you confirm satisfaction. Not a second before. End-to-end encrypted transactions.",
  },
  {
    title: "Real-Time Tracking",
    desc: "Share your live location with trusted contacts. Track your mechanic's arrival in real time. Know exactly when help will arrive.",
  },
  {
    title: "Transparent Pricing",
    desc: "The price you see is the price you pay. No surge pricing, no hidden fees, no surprises. Every cost is displayed before you confirm.",
  },
  {
    title: "Ratings & Reviews",
    desc: "Every service ends with a rating. Professionals must maintain 4.5+ stars to remain active. Your feedback keeps the platform trustworthy.",
  },
  {
    title: "24/7 Support",
    desc: "Our support team is available around the clock. If something doesn't feel right, we're one tap away.",
  },
];

const faqItems = [
  {
    q: "How do you verify mechanics?",
    a: "Every mechanic undergoes identity verification (government ID), credential validation (certifications, experience), an in-person interview, and a 30-day probationary period with customer ratings. Only mechanics who maintain a 4.5+ rating remain active on the platform.",
  },
  {
    q: "Is my payment information secure?",
    a: "Absolutely. All payments are processed through PCI-compliant infrastructure. Your payment details are encrypted end-to-end and never shared with the mechanic. Funds are held in escrow until you confirm satisfaction.",
  },
  {
    q: "What if I'm not satisfied with the service?",
    a: "If you're not satisfied, don't release the payment. Contact our support team and we'll help resolve the issue. We have a satisfaction guarantee that ensures you only pay for work you're happy with.",
  },
  {
    q: "Can I share my trip status with family?",
    a: "Yes. The ClutchD app allows you to share your real-time location and service status with trusted contacts. They'll know when your mechanic arrives and when the job is complete.",
  },
];

export default function SafetyPage() {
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
              <span>Safety</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Safety & Trust
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              ClutchD is built on trust. Every feature, every process, and every
              policy is designed to keep you safe — whether you&apos;re a driver,
              mechanic, garage, or fleet.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* SAFETY FEATURES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Safety isn't a feature. It's the foundation.">
              How We Keep You Safe
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {safetyItems.map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.06}>
                <GlassCard hover className="p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 1L3 3V7C3 10.31 5.25 13.33 8 14C10.75 13.33 13 10.31 13 7V3L8 1Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 8L7.5 9.5L10 6.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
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

      {/* FAQ */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <StaggerReveal>
            <SectionHeading subtitle="Common questions about safety and trust.">
              Safety FAQ
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 space-y-4">
            {faqItems.map((item, i) => (
              <StaggerReveal key={item.q} delay={i * 0.06}>
                <GlassCard className="p-6">
                  <h3 className="font-display text-base text-text-primary">
                    {item.q}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.a}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <StaggerReveal>
        <section className="bg-surface px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Have a safety concern?
            </h2>
            <p className="mt-3 text-text-secondary">
              Our team is available 24/7. Reach out anytime.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="mailto:safety@clutchd.com"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                Contact Safety Team
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
