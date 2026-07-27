"use client";
import React from "react";

interface SidebarProps {
  activeView: "driver" | "mechanic" | "garage" | "fleet" | "marketplace";
  onViewChange: (view: "driver" | "mechanic" | "garage" | "fleet" | "marketplace") => void;
}

/* ── Inline SVG Icons ── */

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M3 21V9l9-6 9 6v12" />
      <rect x="5" y="10" width="14" height="11" rx="1" />
      <rect x="9" y="14" width="6" height="7" rx="0.5" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h3l4 3v5h-7V8z" />
      <circle cx="5.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </svg>
  );
}

function ShoppingBagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

/* ── Lookup ── */

const views: {
  id: SidebarProps["activeView"];
  label: string;
  ariaLabel: string;
  Icon: () => React.ReactNode;
}[] = [
  { id: "driver", label: "Driver", ariaLabel: "Driver view", Icon: MapPinIcon },
  { id: "mechanic", label: "Mechanic", ariaLabel: "Mechanic view", Icon: WrenchIcon },
  { id: "garage", label: "Garage", ariaLabel: "Garage view", Icon: BuildingIcon },
  { id: "fleet", label: "Fleet", ariaLabel: "Fleet view", Icon: TruckIcon },
  { id: "marketplace", label: "Marketplace", ariaLabel: "Marketplace view", Icon: ShoppingBagIcon },
];

/* ── Component ── */

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <nav
      className="flex h-full w-14 flex-col items-center border-r border-slate-200 bg-white py-4"
      aria-label="Dashboard navigation"
    >
      {/* Logo */}
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-[10px] font-bold text-white">
        C
      </div>

      {/* Navigation buttons */}
      <div className="mt-4 flex flex-col items-center gap-4">
        {views.map(({ id, label, ariaLabel, Icon }) => {
          const isActive = activeView === id;

          return (
            <div key={id} className="group relative">
              <button
                onClick={() => onViewChange(id)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                }`}
                aria-label={ariaLabel}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon />
              </button>

              {/* Tooltip */}
              <span className="pointer-events-none invisible absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs text-white opacity-0 shadow-sm transition-all duration-150 group-hover:visible group-hover:opacity-100">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
