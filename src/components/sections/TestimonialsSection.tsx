"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "motion/react";

// ── Easing ──

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Data ──

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "rajesh",
    quote:
      "ClutchD transformed how we manage our garage. What used to take three phone calls and a notebook is now a single tap on my phone. My mechanics are happier, my customers are happier, and for the first time in 15 years, I actually know what our monthly profit looks like.",
    name: "Rajesh Kumar",
    role: "Garage Owner",
    location: "Coimbatore",
    initials: "RK",
  },
  {
    id: "priya",
    quote:
      "We run 42 delivery vehicles across Pune. Before ClutchD, tracking maintenance was a nightmare \u2014 spreadsheet chaos, missed service intervals, breakdowns at the worst possible times. Now I get alerts before a problem happens. Our downtime dropped by 60% in the first quarter alone.",
    name: "Priya Sharma",
    role: "Fleet Operator",
    location: "Pune",
    initials: "PS",
  },
  {
    id: "arun",
    quote:
      "I\u2019ve been fixing cars since I was 19, but I never had a proper way to manage bookings or keep service records. ClutchD changed that. Customers can find me, book a slot, and I can order parts without leaving the workshop. My income has doubled because I\u2019m not wasting hours on logistics.",
    name: "Arun Patel",
    role: "Freelance Mechanic",
    location: "Surat",
    initials: "AP",
  },
  {
    id: "sneha",
    quote:
      "Finding a trustworthy mechanic used to be a gamble. With ClutchD, I can see ratings, compare prices, and book with confidence. When my car needed emergency repairs last month, the platform connected me to a nearby garage in minutes. The transparency is a complete game-changer.",
    name: "Sneha Reddy",
    role: "Car Owner",
    location: "Hyderabad",
    initials: "SR",
  },
];

// ── Decorative quote-mark SVG ──

function QuoteMarkLarge() {
  return (
    <svg
      viewBox="0 0 76 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 w-9 text-blue-600/20 md:h-12 md:w-12"
      aria-hidden="true"
    >
      <path
        d="M22.8 0C10.133 0 0 10.133 0 22.8c0 10.133 6.333 17.733 15.2 20.267L10.133 64H25.333L33.067 40V0H22.8zM60.8 0C48.133 0 38 10.133 38 22.8c0 10.133 6.333 17.733 15.2 20.267L48.133 64H63.333L71.067 40V0H60.8z"
        fill="currentColor"
      />
    </svg>
  );
}

// ── Avatar initial circle ──

function AvatarCircle({ initials }: { initials: string }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold tracking-wide text-white md:h-12 md:w-12 md:text-sm">
      {initials}
    </div>
  );
}

// ── Individual testimonial slide ──

function TestimonialSlide({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.12 }}
      className="w-[82vw] flex-shrink-0 snap-start md:w-[520px] lg:w-[620px]"
    >
      <div
          className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:border-blue-200 md:p-10"
          style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
        {/* Decorative quote */}
        <QuoteMarkLarge />

        {/* Quote body */}
        <blockquote className="mt-4 flex-1 text-balance text-base leading-relaxed text-slate-700 md:text-lg md:leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Author byline */}
        <div className="mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">
          <AvatarCircle initials={testimonial.initials} />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {testimonial.name}
            </p>
            <p className="text-sm text-text-muted">
              {testimonial.role} &middot; {testimonial.location}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ── Section ──

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    if (scrollWidth <= clientWidth) return;
    const maxScroll = scrollWidth - clientWidth;
    const progress = scrollLeft / maxScroll;
    const index = Math.round(progress * (TESTIMONIALS.length - 1));
    setActiveIndex(Math.min(index, TESTIMONIALS.length - 1));
  }, []);

  const scrollTo = (index: number) => {
    scrollRef.current?.children[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
    });
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 lg:py-32">
      {/* Radial gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(37,99,235,0.04), transparent)",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2 className="text-balance text-3xl font-medium tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Trusted by automotive businesses across India
          </h2>
          <p className="mt-3 max-w-2xl text-balance text-slate-500">
            Real stories from real people keeping the country moving.
          </p>
        </motion.div>

        {/* ── Horizontal scrollable carousel ── */}
        <div className="relative mt-12 md:mt-16">
          {/* Scroll container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="testimonial-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:gap-6"
          >
            {TESTIMONIALS.map((t, i) => (
              <TestimonialSlide key={t.id} testimonial={t} index={i} />
            ))}
          </div>

          {/* Scrollbar hide + dot animation */}
          <style>{`
            .testimonial-scroll::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* ── Pagination dots ── */}
          <div className="mt-8 flex justify-center gap-2.5">
            {TESTIMONIALS.map((_, i) => (
              <motion.button
                key={i}
                layout
                onClick={() => scrollTo(i)}
                className={`rounded-full transition-[background-color,transform] duration-200 ${
                  i === activeIndex
                    ? "h-2 w-8 bg-blue-600"
                    : "h-2 w-2 bg-slate-300 hover:bg-slate-400 hover:scale-125"
                }`}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
