import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

const marketStats = [
  { value: "1.2B", label: "Vehicles worldwide" },
  { value: "$700B+", label: "Auto repair market" },
  { value: "90%", label: "Shops are independent" },
];

const tractionMetrics = {
  revenueGrowth: "3x YoY",
  activeMechanics: "2,500+",
  citiesCovered: "200+",
  completedServices: "10,000+",
};

const competitivePositioning = [
  {
    competitor: "Generalist platforms (TaskRabbit, Thumbtack)",
    advantage:
      "Automotive-specific — mechanics aren't 'handymen.' Every feature is built for the workflow of vehicle service.",
  },
  {
    competitor: "Legacy booking tools",
    advantage:
      "Built for the full workflow, not generic e-commerce. Booking, parts, payments, and management in one system.",
  },
  {
    competitor: "Parts-only marketplaces (RockAuto)",
    advantage:
      "Bookings + parts in one ecosystem. Parts arrive before the car does because they're ordered as part of the service.",
  },
  {
    competitor: "Fleet-only software (Samsara)",
    advantage:
      "Multi-sided platform — drivers, mechanics, garages, and fleets on a single network. Data flows across all sides.",
  },
];

const team = [
  {
    name: "Dharaneesh U",
    title: "Founder & CEO",
    background:
      "Built the first version of ClutchD after watching a mechanic drive 40 km on a Sunday to help a stranded student — and refuse payment.",
  },
  {
    name: "Dev Anand S",
    title: "Co-Founder & CTO",
    background:
      "Architected the real-time matching engine and marketplace infrastructure. Previously built large-scale distributed systems.",
  },
  {
    name: "Harikrishnan V",
    title: "Lead Engineer",
    background:
      "Owns the driver and mechanic booking pipeline. Focus on reliability, latency, and developer experience.",
  },
];

export const metadata: Metadata = {
  title: "Investors — ClutchD",
  description:
    "ClutchD is building the connected operating system for automotive care. Explore our market opportunity, traction, and vision for the future of vehicle service.",
  openGraph: {
    title: "Investors — ClutchD",
    description:
      "Explore ClutchD's market opportunity, traction metrics, and vision for the future of automotive care.",
    siteName: "ClutchD",
    type: "website",
  },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function InvestorsPage() {
  return (
    <>
      {/* A. HERO */}
      <StaggerReveal>
        <section className="bg-background px-6 py-24 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex items-center gap-1 text-sm text-text-muted">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Investors</span>
            </div>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              For Investors
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              Building the operating system for a trillion-dollar industry.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* B. MARKET STATS */}
      <section className="bg-surface px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-3">
          {marketStats.map((stat, i) => (
            <StaggerReveal key={stat.label} delay={i * 0.1}>
              <GlassCard className="p-8 text-center">
                <p className="font-display text-4xl text-primary md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-text-muted">{stat.label}</p>
              </GlassCard>
            </StaggerReveal>
          ))}
        </div>
      </section>

      {/* C. TRACTION */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Real metrics from a real business.">
              Traction
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            <StaggerReveal delay={0.05}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-2xl text-primary md:text-3xl">
                  {tractionMetrics.revenueGrowth}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-text-muted">
                  Revenue Growth
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.1}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-2xl text-primary md:text-3xl">
                  {tractionMetrics.activeMechanics}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-text-muted">
                  Active Mechanics
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.15}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-2xl text-primary md:text-3xl">
                  {tractionMetrics.citiesCovered}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-text-muted">
                  Cities Covered
                </p>
              </GlassCard>
            </StaggerReveal>
            <StaggerReveal delay={0.2}>
              <GlassCard className="p-6 text-center">
                <p className="font-display text-2xl text-primary md:text-3xl">
                  {tractionMetrics.completedServices}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-text-muted">
                  Completed Services
                </p>
              </GlassCard>
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* D. COMPETITIVE POSITIONING */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="We're not a generalist platform pretending to understand automotive.">
              Why ClutchD Wins
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {competitivePositioning.map((item, i) => (
              <StaggerReveal key={item.competitor} delay={i * 0.08}>
              <GlassCard hover className="p-6">
                <div className="border-l-2 border-primary/30 pl-4">
                  <p className="text-sm font-medium text-text-primary">
                    {item.competitor}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {item.advantage}
                  </p>
                </div>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. TEAM */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="Domain experts who understand automotive, technology, and India.">
              The Team
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, i) => (
              <StaggerReveal key={member.name} delay={i * 0.1}>
              <GlassCard className="p-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-elevated">
                  <span className="font-display text-xl text-primary">
                    {getInitials(member.name)}
                  </span>
                </div>
                <p className="mt-3 font-display text-lg text-text-primary">
                  {member.name}
                </p>
                <p className="text-xs text-text-muted">{member.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {member.background}
                </p>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. CTA */}
      <StaggerReveal>
      <section className="bg-surface px-6 py-20 text-left">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
            Interested in investing?
          </h2>
          <p className="mt-3 text-text-secondary">
            Let&apos;s talk about the future of automotive care.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="mailto:investors@clutchd.com"
              className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
      </StaggerReveal>
    </>
  );
}
