import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Careers — ClutchD",
  description:
    "Join ClutchD and help build the operating system for automotive care. Explore open roles in engineering, product, design, and more.",
  openGraph: {
    title: "Careers — ClutchD",
    description:
      "Join ClutchD and help build the operating system for automotive care. Explore open roles.",
    siteName: "ClutchD",
    type: "website",
  },
};

const openRoles = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Coimbatore / Remote",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Coimbatore",
    type: "Full-time",
  },
  {
    title: "Mobile Engineer (React Native)",
    department: "Engineering",
    location: "Coimbatore / Remote",
    type: "Full-time",
  },
  {
    title: "Customer Success Manager",
    department: "Operations",
    location: "Coimbatore",
    type: "Full-time",
  },
  {
    title: "Data Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Marketing Lead",
    department: "Marketing",
    location: "Coimbatore",
    type: "Full-time",
  },
];

const values = [
  {
    title: "Build for real people",
    desc: "Every feature starts with the question: does this make someone's job easier?",
  },
  {
    title: "Move with purpose",
    desc: "We ship fast, but we think long term. Quality over quantity, always.",
  },
  {
    title: "Trust your team",
    desc: "We hire smart people and get out of their way. Autonomy with accountability.",
  },
  {
    title: "Stay close to the problem",
    desc: "Spend time in garages, talk to mechanics, drive with fleet operators. The answers are in the field.",
  },
];

export default function CareersPage() {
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
              <span>Careers</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Join the Team
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              We&apos;re building the operating system for automotive care. Come
              help us build something that matters.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* VALUES */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <StaggerReveal>
            <SectionHeading subtitle="How we work and what we believe.">
              Our Culture
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {values.map((value, i) => (
              <StaggerReveal key={value.title} delay={i * 0.08}>
                <GlassCard className="p-5">
                  <div className="mb-3 h-1 w-10 rounded-full bg-primary" />
                  <h3 className="font-display text-base text-text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {value.desc}
                  </p>
                </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <StaggerReveal>
            <SectionHeading subtitle="Help us build the future of automotive care.">
              Open Roles
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 space-y-4">
            {openRoles.map((role, i) => (
              <StaggerReveal key={role.title} delay={i * 0.06}>
                <GlassCard hover className="flex items-center justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <span className="text-primary">{role.department}</span>
                      <span className="h-1 w-1 rounded-full bg-text-muted" />
                      <span>{role.location}</span>
                      <span className="h-1 w-1 rounded-full bg-text-muted" />
                      <span>{role.type}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg text-text-primary">
                      {role.title}
                    </h3>
                  </div>
                  <a
                    href="mailto:careers@clutchd.com"
                    className="shrink-0 rounded-button bg-primary px-5 py-2 text-sm font-medium text-white transition-all hover:bg-primary-dark"
                  >
                    Apply
                  </a>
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
              Don&apos;t see the right role?
            </h2>
            <p className="mt-3 text-text-secondary">
              We&apos;re always looking for great people. Send us your resume.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="mailto:careers@clutchd.com"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-border-default px-8 py-3.5 text-base font-medium text-text-primary transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.98]"
              >
                careers@clutchd.com
              </a>
            </div>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
