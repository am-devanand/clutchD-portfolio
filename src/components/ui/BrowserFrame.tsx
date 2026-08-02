"use client";

import type { ReactNode } from "react";

interface BrowserFrameProps {
  children: ReactNode;
  className?: string;
}

export function BrowserFrame({ children, className = "" }: BrowserFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border-subtle bg-white shadow-card ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-border-subtle bg-slate-50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-amber-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <div className="mx-auto flex-1 max-w-full sm:max-w-[60%] rounded-md bg-slate-200 px-3 py-1.5 text-center text-xs text-slate-500">
          app.clutchd.com
        </div>
        <div className="w-12" />
      </div>
      {/* Content */}
      <div className="relative">{children}</div>
    </div>
  );
}
