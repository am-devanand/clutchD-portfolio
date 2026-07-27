"use client";

import type { ReactNode } from "react";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
}

/** Temporary static wrapper — animations disabled until whileInView is debugged */
export function StaggerReveal({
  children,
  className = "",
}: StaggerRevealProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
