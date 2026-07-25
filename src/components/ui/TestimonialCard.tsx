import { GlassCard } from "./GlassCard";

interface TestimonialCardProps {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatar?: string;
  featured?: boolean;
}

export function TestimonialCard({
  name,
  role,
  location,
  quote,
  rating,
  featured = false,
}: TestimonialCardProps) {
  return (
    <GlassCard
      hover
      className={`p-6 ${featured ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-elevated">
          <span className="font-display text-lg text-primary">
            {name.charAt(0)}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">
              {name}
            </span>
            <span className="text-xs text-text-muted">{location}</span>
          </div>
          <span className="text-xs text-text-muted">{role}</span>
          <div className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-sm ${i < rating ? "text-primary" : "text-border-default"}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-text-secondary">
        {featured ? (
          <>
            <span className="font-display text-2xl leading-none text-primary">
              &ldquo;
            </span>
            {quote}
          </>
        ) : (
          `"${quote}"`
        )}
      </p>
    </GlassCard>
  );
}
