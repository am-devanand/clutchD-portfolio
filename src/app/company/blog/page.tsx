import Link from "next/link";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

export const metadata: Metadata = {
  title: "Blog — ClutchD",
  description:
    "Insights, stories, and updates from the ClutchD team. Read about automotive care, technology, and building the future of vehicle service.",
  openGraph: {
    title: "Blog — ClutchD",
    description:
      "Insights, stories, and updates from the ClutchD team. Read about automotive care, technology, and building the future.",
    siteName: "ClutchD",
    type: "website",
  },
};

const blogPosts = [
  {
    date: "July 20, 2026",
    category: "Company",
    title: "Why We Built ClutchD: The Sunday Mechanic Story",
    excerpt:
      "It started with a car that wouldn't start, a student who couldn't afford a tow truck, and a mechanic who showed up anyway — on a Sunday, with borrowed tools, and refused to take money.",
    author: "Dharaneesh U",
    readTime: "5 min read",
  },
  {
    date: "July 15, 2026",
    category: "Product",
    title: "Introducing the Parts Marketplace — Parts When You Need Them",
    excerpt:
      "Finding a mechanic is step one. Getting the right part at the right price is step two. Today, we're closing the loop with the ClutchD Parts Marketplace.",
    author: "Dev Anand S",
    readTime: "4 min read",
  },
  {
    date: "July 8, 2026",
    category: "Engineering",
    title: "How We Built Real-Time Tracking at 200ms Latency",
    excerpt:
      "Our WebSocket-based tracking system pushes 10 location updates per second with sub-second latency. Here's how we architected it for scale.",
    author: "Harikrishnan V",
    readTime: "8 min read",
  },
  {
    date: "June 28, 2026",
    category: "Product",
    title: "Introducing Fleet Management — One Dashboard for Your Entire Fleet",
    excerpt:
      "Managing 80 vehicles used to mean spreadsheets and firefighting. Not anymore. ClutchD Fleet gives you real-time visibility into every vehicle.",
    author: "Dev Anand S",
    readTime: "3 min read",
  },
  {
    date: "June 20, 2026",
    category: "Company",
    title: "ClutchD Crosses 10,000 Services Completed",
    excerpt:
      "Ten thousand services. Every one taught us something about what drivers, mechanics, and garages actually need.",
    author: "Dharaneesh U",
    readTime: "4 min read",
  },
  {
    date: "June 10, 2026",
    category: "Engineering",
    title: "Why We Chose PostGIS for Proximity Matching",
    excerpt:
      "When a driver needs help, every millisecond counts. Here's why PostGIS powers our geospatial matching engine and how we keep queries under 50ms.",
    author: "Harikrishnan V",
    readTime: "6 min read",
  },
];

export default function BlogPage() {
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
              <span>Blog</span>
            </nav>

            <h1 className="mt-8 font-display text-4xl italic text-text-primary md:text-5xl">
              Blog
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-text-secondary">
              Stories, insights, and updates from the team building the
              operating system for automotive care.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* POSTS */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-12">
            {blogPosts.map((post, i) => (
              <StaggerReveal key={post.title} delay={i * 0.06}>
                <article className="group border-b border-border-subtle pb-12 last:border-0">
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <time>{post.date}</time>
                    <span className="h-1 w-1 rounded-full bg-text-muted" />
                    <span className="text-primary">{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-text-muted" />
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl italic text-text-primary transition-colors duration-150 group-hover:text-primary md:text-3xl">
                    <a href="#">{post.title}</a>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-elevated">
                      <span className="text-xs font-medium text-primary">
                        {post.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <span className="text-sm text-text-muted">{post.author}</span>
                  </div>
                </article>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <StaggerReveal>
        <section className="bg-background px-6 py-20 text-left">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="font-display text-3xl italic text-text-primary md:text-4xl">
              Stay in the loop
            </h2>
            <p className="mt-3 text-text-secondary">
              Get the latest ClutchD updates delivered to your inbox.
            </p>
            <form className="mt-8 mx-auto flex max-w-md gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-button border border-border-default bg-surface px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-primary"
              />
              <button
                type="submit"
                className="shrink-0 rounded-button bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary-dark"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </StaggerReveal>
    </>
  );
}
