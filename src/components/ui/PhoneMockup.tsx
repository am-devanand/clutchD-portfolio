"use client";

import type { ReactNode } from "react";

interface PhoneMockupProps {
  children: ReactNode;
  className?: string;
}

export function PhoneMockup({ children, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={`relative mx-auto max-w-[280px] rounded-[2rem] border-2 border-border-default bg-background p-3 shadow-2xl ${className}`}
    >
      {/* Notch */}
      <div className="mx-auto mb-3 h-5 w-20 rounded-full bg-surface-elevated" />
      {/* Screen */}
      <div className="overflow-hidden rounded-xl">{children}</div>
      {/* Home indicator */}
      <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-border-default" />
    </div>
  );
}
