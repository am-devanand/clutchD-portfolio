import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { site } from "@/data/site";
import type { Metadata } from "next";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

const founderStory = {
  long: `Every automotive startup begins with the same observation: the car repair industry is broken.

ClutchD began differently. It began with a car that wouldn't start, a student who couldn't afford a tow truck, and a mechanic who showed up anyway — on a Sunday, with borrowed tools, and refused to take money.

That mechanic wasn't running a business. He was running a calling.

The founder of ClutchD watched this happen and realized something: the problem wasn't the mechanic. It was the system. There was no way for a good mechanic to build a reputation without word of mouth. No way for a stranded driver to find someone they could trust. No way for a garage to manage jobs without whiteboards and WhatsApp. No way for a fleet operator to see maintenance as anything but chaos.

ClutchD was built to be that system.

Not a directory. Not a marketplace. Not an app.

An operating system for the people who keep the world moving — the drivers who depend on their cars, the mechanics who fix them, the garages that support them, and the fleets that run on them.`,
  values: [
    {
      title: "Trust is earned, not assumed",
      description: "Every mechanic is verified. Every transaction is escrowed. Every rating is real. We earn trust through systems, not promises.",
    },
    {
      title: "The mechanic is the hero",
      description: "We build for the person with grease on their hands. If the experience works for them, it works for everyone.",
    },
    {
      title: "Transparency is non-negotiable",
      description: "Pricing before service. ETAs before booking. No surge pricing. No hidden fees. No fine print.",
    },
    {
      title: "Technology should remove friction, not add to it",
      description: "Every feature we build starts with the question: does this make someone's job easier or harder?",
    },
    {
      title: "Small businesses deserve enterprise tools",
      description: "A three-person garage should have the same operational intelligence as a 500-vehicle fleet. We level the playing field.",
    },
  ],
};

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

const testimonials = [
  {
    id: "t1",
    name: "Rajesh K.",
    role: "Driver",
    location: "Bangalore",
    quote:
      "My car broke down on the highway at 11 PM. Within 20 minutes, a mechanic was there. I didn't have to negotiate, didn't have to worry about cash. ClutchD just worked.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Priya S.",
    role: "Mechanic",
    location: "Chennai",
    quote:
      "I used to spend hours quoting jobs on WhatsApp. Now my calendar fills itself, I get paid on time, and customers already trust me because of my rating. It changed my business.",
    rating: 5,
  },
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
          <div className="mx-auto max-w-[1200px] px-6 text-center">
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
        <div className="mx-auto max-w-[1200px] px-6">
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
        <div className="mx-auto max-w-[1200px] px-6">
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
        <div className="mx-auto max-w-[1200px] px-6">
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
      <section className="bg-background py-20 text-left">
        <div className="mx-auto max-w-[1200px] px-6">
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
