import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { founderStory } from "@/data/founder-story";
import { team } from "@/data/investor";
import { testimonials } from "@/data/testimonials";
import { site } from "@/data/site";
import type { Metadata } from "next";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "About — ClutchD",
  description:
    "Learn the ClutchD story — how a broken car and a mechanic who showed up on a Sunday became the connected operating system for automotive care.",
  openGraph: {
    title: "About — ClutchD",
    description:
      "Learn the ClutchD story — how a broken car became the connected operating system for automotive care.",
    siteName: "ClutchD",
    type: "website",
  },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");
}

export default function AboutPage() {
  const paragraphs = founderStory.long.split("\n\n").filter(Boolean);

  return (
    <>
      {/* HERO */}
      <StaggerReveal>
        <section className="bg-background py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h1 className="font-display text-4xl italic text-text-primary md:text-5xl">
              About ClutchD
            </h1>
            <p className="mt-3 text-lg text-text-secondary">
              {site.tagline}
            </p>
            <p className="mt-4 text-sm text-text-muted">
              <Link
                href="/"
                className="transition-colors duration-150 hover:text-primary"
              >
                {site.name}
              </Link>
              {" / About"}
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* STORY */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <StaggerReveal>
            <SectionHeading subtitle="A broken car should not mean a broken day.">
              Our Story
            </SectionHeading>
          </StaggerReveal>
          <div className="mt-12 grid gap-16 md:grid-cols-2">
            <StaggerReveal delay={0.1}>
              <div className="space-y-6 text-base leading-relaxed text-text-secondary md:text-lg">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </StaggerReveal>
            <div className="space-y-4">
              {founderStory.values.map((value) => (
                <StaggerReveal key={value.title} delay={0.15}>
                  <GlassCard className="p-5">
                    <div className="mb-3 h-1 w-12 rounded-full bg-primary" />
                    <h3 className="font-display text-lg text-text-primary">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary">
                      {value.description}
                    </p>
                  </GlassCard>
                </StaggerReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <StaggerReveal>
            <SectionHeading subtitle="The people building the operating system for automotive care.">
              Meet the Team
            </SectionHeading>
          </StaggerReveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <StaggerReveal key={member.name} delay={0.1} stagger={0.05}>
                <GlassCard className="p-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-surface-elevated">
                  <span className="font-display text-2xl text-primary">
                    {getInitials(member.name)}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl text-text-primary">
                  {member.name}
                </h3>
                <p className="text-sm text-text-muted">{member.title}</p>
                <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                  {member.background}
                </p>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6">
          <StaggerReveal>
            <SectionHeading subtitle="Hear from the people who use ClutchD every day.">
              Trusted by thousands
            </SectionHeading>
          </StaggerReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <StaggerReveal key={t.id} delay={0.1} stagger={0.05}>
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
      <section className="bg-background py-24 text-center">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
            Join the network
          </h2>
          <p className="mt-3 text-text-secondary">
            Be part of India&apos;s automotive revolution.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="/solutions/customers"
              className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
            >
              Get Started
            </a>
            <a
              href="/company/careers"
              className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </section>
      </StaggerReveal>
    </>
  );
}
