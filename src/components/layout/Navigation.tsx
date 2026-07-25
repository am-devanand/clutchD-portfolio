"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useTheme } from "./ThemeProvider";

export function Navigation() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-border-subtle bg-background/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-xl italic tracking-tight text-primary"
        >
          ClutchD
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/solutions/customers"
            className="hidden rounded-button bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark md:inline-flex"
          >
            Get Started
          </Link>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-muted transition-colors hover:text-text-primary"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                <circle cx={8} cy={8} r={3} stroke="currentColor" strokeWidth={1.5} />
                <line x1={8} y1={1} x2={8} y2={3} stroke="currentColor" strokeWidth={1.5} />
                <line x1={8} y1={13} x2={8} y2={15} stroke="currentColor" strokeWidth={1.5} />
                <line x1={1} y1={8} x2={3} y2={8} stroke="currentColor" strokeWidth={1.5} />
                <line x1={13} y1={8} x2={15} y2={8} stroke="currentColor" strokeWidth={1.5} />
                <line x1={3.5} y1={3.5} x2={4.5} y2={4.5} stroke="currentColor" strokeWidth={1.5} />
                <line x1={11.5} y1={11.5} x2={12.5} y2={12.5} stroke="currentColor" strokeWidth={1.5} />
                <line x1={3.5} y1={12.5} x2={4.5} y2={11.5} stroke="currentColor" strokeWidth={1.5} />
                <line x1={11.5} y1={4.5} x2={12.5} y2={3.5} stroke="currentColor" strokeWidth={1.5} />
              </svg>
            ) : (
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                <path
                  d="M13 10.5C12 11.5 10.5 12 9 12C6 12 4 10 4 7C4 5.5 4.5 4 5.5 3C3 3.5 1 5.5 1 8.5C1 11.5 3.5 14 6.5 14C9.5 14 11.5 12 13 10.5Z"
                  stroke="currentColor"
                  strokeWidth={1.5}
                />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
