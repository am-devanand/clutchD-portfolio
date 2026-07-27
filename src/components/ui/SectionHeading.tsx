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
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-slate-500 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
