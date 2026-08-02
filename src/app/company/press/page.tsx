import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Press — ClutchD",
  description:
    "Press resources, media coverage, and announcements from ClutchD — the connected operating system for automotive care.",
  openGraph: {
    title: "Press — ClutchD",
    description:
      "Press resources, media coverage, and announcements from ClutchD — the connected operating system for automotive care.",
    siteName: "ClutchD",
    type: "website",
  },
};

const pressReleases = [
  {
    date: "July 1, 2026",
    title: "ClutchD Launches Parts Marketplace, Extending Platform Beyond Service Booking",
    source: "TechCrunch",
    excerpt:
      "ClutchD, the connected operating system for automotive care, has launched a parts marketplace that allows users to order OEM and aftermarket auto parts with scheduled delivery, directly integrated with the company's service booking platform.",
  },
  {
    date: "June 15, 2026",
    title: "ClutchD Raises Seed Round to Build the 'Operating System for Automotive Care'",
    source: "YourStory",
    excerpt:
      "Coimbatore-based ClutchD has raised an undisclosed seed round to expand its platform that connects drivers, mechanics, garages, and fleets on a single unified system.",
  },
  {
    date: "May 20, 2026",
    title: "How ClutchD Is Bringing Trust Back to Car Repairs",
    source: "The Ken",
    excerpt:
      "By combining real-time tracking, secure escrow payments, and a multi-sided platform, ClutchD is tackling the trust deficit that has plagued India's automotive service industry.",
  },
  {
    date: "April 10, 2026",
    title: "ClutchD Crosses 10,000 Services in Under Six Months",
    source: "Economic Times",
    excerpt:
      "The Coimbatore-based startup has processed over 10,000 service requests across 200+ cities, with an average rating of 4.8 stars.",
  },
];

const mediaAssets = [
  { name: "Brand Guidelines", format: "PDF" },
  { name: "Logo Kit", format: "ZIP (SVG, PNG)" },
  { name: "Product Screenshots", format: "ZIP (PNG)" },
  { name: "Team Photos", format: "ZIP (JPG)" },
  { name: "Press Kit", format: "ZIP (All assets)" },
];

export default function PressPage() {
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
              <span>Press</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Press & Media
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              Resources for journalists, analysts, and media professionals
              covering ClutchD.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* PRESS RELEASES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <StaggerReveal>
            <SectionHeading subtitle="Latest announcements from ClutchD.">
              Press Releases
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 space-y-8">
            {pressReleases.map((item, i) => (
              <StaggerReveal key={item.title} delay={i * 0.08}>
                <article className="border-b border-border-subtle pb-8 last:border-0">
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <time>{item.date}</time>
                    <span className="h-1 w-1 rounded-full bg-text-muted" />
                    <span className="text-primary">{item.source}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl italic text-text-primary md:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.excerpt}
                  </p>
                  <a
                    href="#"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary-dark"
                  >
                    Read more
                    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M6 4L10 8L6 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </article>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA ASSETS */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <StaggerReveal>
            <SectionHeading subtitle="Download logos, screenshots, and brand assets.">
              Media Assets
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 space-y-3">
            {mediaAssets.map((asset, i) => (
              <StaggerReveal key={asset.name} delay={i * 0.06}>
                <GlassCard hover className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <svg className="h-4 w-4 text-primary" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 3V11M8 11L11 8M8 11L5 8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M2 12V13.5C2 14.33 2.67 15 3.5 15H12.5C13.33 15 14 14.33 14 13.5V12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {asset.name}
                      </p>
                      <p className="text-xs text-text-muted">{asset.format}</p>
                    </div>
                  </div>
                  <button className="rounded-button border border-border-default px-4 py-1.5 text-xs font-medium text-text-primary transition-all hover:border-primary hover:text-primary">
                    Download
                  </button>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <StaggerReveal>
        <section className="bg-surface px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Press Inquiries
            </h2>
            <p className="mt-3 text-text-secondary">
              For media inquiries, interview requests, or more information.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="mailto:press@clutchd.com"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
              >
                press@clutchd.com
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
