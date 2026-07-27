"use client";

interface TagChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function TagChip({ label, active = false, onClick }: TagChipProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
        active
          ? "border-primary bg-blue-50 text-primary shadow-[0_0_12px_rgba(37,99,235,0.1)]"
          : "border-border-default text-slate-400 hover:border-primary/50 hover:text-slate-600"
      }`}
    >
      {label}
    </button>
  );
}
