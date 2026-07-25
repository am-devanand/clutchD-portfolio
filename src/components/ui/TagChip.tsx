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
          ? "border-primary bg-primary/10 text-primary shadow-[0_0_12px_rgba(212,160,17,0.12)]"
          : "border-border-default text-text-muted hover:border-primary/50 hover:text-text-secondary"
      }`}
    >
      {label}
    </button>
  );
}
