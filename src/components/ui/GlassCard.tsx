import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({
  children,
  className = "",
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={`rounded-glass border border-border-subtle bg-surface/80 backdrop-blur-md ${hover ? "transition-all duration-250 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_4px_20px_rgba(212,160,17,0.08)]" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
