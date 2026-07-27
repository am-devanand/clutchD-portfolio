"use client";

interface TestimonialCardProps {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  className?: string;
}

export function TestimonialCard({
  name,
  role,
  location,
  quote,
  rating,
  className = "",
}: TestimonialCardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-6 ${className}`}
    >
      {/* Star rating */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`h-4 w-4 ${i < rating ? "text-amber-400" : "text-slate-200"}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="mt-4">
        <p className="text-sm font-medium text-slate-900">{name}</p>
        <p className="text-xs text-slate-400">
          {role} &middot; {location}
        </p>
      </div>
    </div>
  );
}
