import type { ReactNode } from "react";

type BadgeVariant = "default" | "success" | "warning" | "popular";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-white text-slate-600 border-border-subtle",
  success: "bg-green-50 text-green-600 border-green-200",
  warning: "bg-amber-50 text-amber-600 border-amber-200",
  popular:
    "bg-blue-50 text-primary border-blue-200 shadow-[0_0_12px_rgba(37,99,235,0.1)]",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
