"use client";

interface DashboardIconsProps {
  type: "driver" | "mechanic" | "garage" | "fleet";
  className?: string;
}

export function DashboardIcons({
  type,
  className = "",
}: DashboardIconsProps) {
  const color = "currentColor";

  switch (type) {
    case "driver":
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className={className}
          style={{ color }}
        >
          <circle cx={20} cy={18} r={8} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <path d="M10 35 C10 28 14 24 20 24 C26 24 30 28 30 35" stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <path d="M28 8 L32 4 L36 8" stroke="currentColor" strokeWidth={1} className="text-primary/30" fill="none" />
          <path d="M28 8 L32 12 L36 8" stroke="currentColor" strokeWidth={1} className="text-primary/30" fill="none" />
        </svg>
      );
    case "mechanic":
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className={className}
          style={{ color }}
        >
          <circle cx={20} cy={16} r={6} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <rect x={14} y={24} width={12} height={14} rx={3} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <line x1={16} y1={28} x2={24} y2={28} stroke="currentColor" strokeWidth={1} className="text-primary/30" />
          <line x1={16} y1={32} x2={22} y2={32} stroke="currentColor" strokeWidth={1} className="text-primary/30" />
        </svg>
      );
    case "garage":
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className={className}
          style={{ color }}
        >
          <path d="M8 18 L20 8 L32 18" stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <rect x={12} y={18} width={16} height={16} rx={2} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <rect x={16} y={24} width={8} height={10} rx={1} stroke="currentColor" strokeWidth={1} className="text-primary/30" fill="none" />
          <line x1={20} y1={24} x2={20} y2={28} stroke="currentColor" strokeWidth={1} className="text-primary/30" />
        </svg>
      );
    case "fleet":
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className={className}
          style={{ color }}
        >
          <rect x={6} y={16} width={28} height={12} rx={3} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <circle cx={14} cy={28} r={4} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <circle cx={26} cy={28} r={4} stroke="currentColor" strokeWidth={1.5} className="text-primary/60" fill="none" />
          <line x1={10} y1={12} x2={14} y2={16} stroke="currentColor" strokeWidth={1} className="text-primary/30" />
          <line x1={30} y1={12} x2={26} y2={16} stroke="currentColor" strokeWidth={1} className="text-primary/30" />
        </svg>
      );
  }
}
