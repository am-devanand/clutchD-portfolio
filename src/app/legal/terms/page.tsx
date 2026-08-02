import Link from "next/link";
import type { Metadata } from "next";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Terms of Service — ClutchD",
  description:
    "ClutchD terms of service. Understand the terms and conditions governing your use of the ClutchD platform.",
  openGraph: {
    title: "Terms of Service — ClutchD",
    description:
      "Terms and conditions governing your use of the ClutchD platform.",
    siteName: "ClutchD",
    type: "website",
  },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using the ClutchD platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use our services.

We may update these terms from time to time. Material changes will be communicated via email or through the platform. Your continued use after such changes constitutes acceptance of the updated terms.`,
  },
  {
    title: "2. Description of Services",
    content: `ClutchD provides a platform that connects drivers, mechanics, garages, and fleet operators for automotive service needs. Our services include mechanic booking, real-time tracking, secure payment processing, parts marketplace, and fleet management tools.

We facilitate transactions between users but are not a party to the actual service agreement between a driver and a mechanic. All service warranties, guarantees, and representations are between the service provider and the customer.`,
  },
  {
    title: "3. User Accounts",
    content: `You must create an account to use our services. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.

You must provide accurate, current, and complete information during registration. We reserve the right to suspend or terminate accounts that provide false information or violate these terms.`,
  },
  {
    title: "4. Driver Terms",
    content: `As a driver using ClutchD, you agree to provide accurate information about your vehicle and service needs. You agree to pay for services rendered through the platform's payment system.

Funds are held in escrow and released to the mechanic only after you confirm satisfaction. If you are unsatisfied with a service, you may dispute the charge through our support system.`,
  },
  {
    title: "5. Mechanic & Garage Terms",
    content: `As a mechanic or garage using ClutchD, you agree to provide accurate information about your qualifications, certifications, and service capabilities. You agree to perform services with reasonable skill and care.

You agree to maintain the confidentiality of customer information and comply with all applicable laws and regulations. Payouts are processed according to your plan terms and may be subject to holding periods.`,
  },
  {
    title: "6. Marketplace Terms",
    content: `Parts purchased through the ClutchD marketplace are subject to availability and pricing determined by our vendor partners. Delivery estimates are provided by vendors and are not guaranteed.

Returns and refunds for marketplace purchases are handled in accordance with our return policy, which varies by product category and vendor.`,
  },
  {
    title: "7. Payment Terms",
    content: `All payments are processed through our PCI-compliant payment infrastructure. The platform fee is clearly displayed before any transaction is confirmed. We do not charge hidden fees.

Subscription plans are billed monthly in advance. You may cancel your subscription at any time, but refunds are provided only as specified in the applicable plan terms.`,
  },
  {
    title: "8. Prohibited Activities",
    content: `You agree not to use the platform for any illegal purpose, to harass or harm others, to manipulate ratings or reviews, to attempt to circumvent our payment systems, or to collect user information without consent.

Violation of these prohibitions may result in immediate account termination and legal action.`,
  },
  {
    title: "9. Limitation of Liability",
    content: `ClutchD provides its platform on an "as is" and "as available" basis. We make no warranties regarding the availability, reliability, or accuracy of our services.

To the maximum extent permitted by law, ClutchD shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.`,
  },
  {
    title: "10. Contact",
    content: `For questions about these terms, please contact us at:

ClutchD Technologies
Coimbatore, Tamil Nadu, India
Email: legal@clutchd.com`,
  },
];

export default function TermsPage() {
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
              <span>Terms of Service</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm text-text-muted">
              Last updated: July 1, 2026
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* CONTENT */}
      <section className="bg-surface px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-12">
            {sections.map((section, i) => (
              <StaggerReveal key={section.title} delay={i * 0.04}>
                <div>
                  <h2 className="font-display text-2xl italic text-text-primary">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary">
                    {section.content.split("\n\n").map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
