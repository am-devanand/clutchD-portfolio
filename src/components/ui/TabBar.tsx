"use client";

import { motion } from "motion/react";

interface Tab {
  id: string;
  label: string;
}

interface TabBarProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}

export function TabBar({ tabs, active, onChange, className = "" }: TabBarProps) {
  return (
    <div
      className={`inline-flex gap-1 rounded-glass border border-border-subtle bg-surface/60 p-1 backdrop-blur-md ${className}`}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            active === tab.id
              ? "text-text-primary"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          {active === tab.id && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute inset-0 rounded-lg bg-surface-elevated"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
