import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  children,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      <h2 className="font-display text-3xl italic tracking-tight text-text-primary md:text-4xl">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-text-secondary md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
