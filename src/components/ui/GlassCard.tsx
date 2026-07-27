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
      className={`rounded-card border border-border-subtle bg-white shadow-card ${hover ? "transition-all duration-250 hover:-translate-y-0.5 hover:shadow-card-hover" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
