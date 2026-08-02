import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Contact — ClutchD",
  description:
    "Get in touch with ClutchD. Reach our team by email, phone, or visit our office in Coimbatore, Tamil Nadu, India.",
  openGraph: {
    title: "Contact — ClutchD",
    description:
      "Get in touch with ClutchD. Reach our team by email, phone, or visit our office in Coimbatore.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="We would love to hear from you.">
            Contact Us
          </SectionHeading>
          <p className="mt-4 text-lg text-text-secondary">
            Have a question, partnership inquiry, or just want to say hello?
            Reach out — our team responds within one business day.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="Find us or reach out directly.">
            Get in Touch
          </SectionHeading>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">Email</p>
              <p className="mt-2 text-lg text-text-primary">
                hello@clutchd.com
              </p>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">Phone</p>
              <p className="mt-2 text-lg text-text-primary">+91</p>
            </div>
            <div className="rounded-lg bg-background p-6">
              <p className="text-sm font-medium text-text-muted">Address</p>
              <p className="mt-2 text-lg text-text-primary">
                Coimbatore, Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
