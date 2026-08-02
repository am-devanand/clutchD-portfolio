import Link from "next/link";
import type { Metadata } from "next";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Privacy Policy — ClutchD",
  description:
    "ClutchD privacy policy. Learn how we collect, use, and protect your personal information when you use our platform.",
  openGraph: {
    title: "Privacy Policy — ClutchD",
    description:
      "Learn how ClutchD collects, uses, and protects your personal information.",
    siteName: "ClutchD",
    type: "website",
  },
};

const sections = [
  {
    title: "Information We Collect",
    content: `We collect information you provide directly to us, including your name, email address, phone number, and payment information when you create an account or make a booking. We also automatically collect certain information when you use our platform, such as your IP address, device type, browser information, and usage data.

Location information is collected when you use our services to find nearby mechanics or share your location for tracking purposes. We only collect this data with your explicit consent.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect to provide, maintain, and improve our services. This includes matching you with mechanics, processing payments, sending service updates, and providing customer support.

We may also use your information to communicate with you about service updates, promotions, and changes to our terms. You can opt out of marketing communications at any time.`,
  },
  {
    title: "Information Sharing",
    content: `We share your information with mechanics, garages, and fleet operators only as necessary to provide our services. For example, when you book a service, we share your location and vehicle information with the assigned mechanic.

We do not sell your personal information to third parties. We may share anonymized, aggregate data for analytics and business purposes.`,
  },
  {
    title: "Data Security",
    content: `We implement industry-standard security measures to protect your information, including encryption in transit and at rest, PCI-compliant payment processing, and regular security audits. Our systems are designed to prevent unauthorized access, disclosure, or modification of your data.`,
  },
  {
    title: "Data Retention",
    content: `We retain your personal information for as long as your account is active or as needed to provide our services. When you delete your account, we delete or anonymize your personal information within 30 days, unless required by law to retain it.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to access, update, or delete your personal information at any time through your account settings. You can also request a copy of your data, restrict processing, or object to certain uses of your data.

To exercise these rights, contact us at privacy@clutchd.com. We will respond to your request within 30 days.`,
  },
  {
    title: "Cookies",
    content: `We use cookies and similar tracking technologies to improve your experience, analyze usage patterns, and serve relevant content. You can control cookie preferences through your browser settings.

We use essential cookies for platform functionality, analytics cookies to understand usage, and preference cookies to remember your settings.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this privacy policy from time to time. Material changes will be communicated via email or through a notice on our platform. Your continued use of ClutchD after such changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "Contact Us",
    content: `If you have questions about this privacy policy or our data practices, please contact us at:

ClutchD Technologies
Coimbatore, Tamil Nadu, India
Email: privacy@clutchd.com`,
  },
];

export default function PrivacyPage() {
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
              <span>Privacy Policy</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Privacy Policy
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
