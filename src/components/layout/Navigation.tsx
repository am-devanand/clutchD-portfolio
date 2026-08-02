"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-4 z-50 w-full px-4 md:px-6">
      <div
        className={`mx-auto flex h-[76px] max-w-[1200px] items-center justify-between rounded-full border px-6 lg:px-6 transition-all duration-300 ${
          scrolled ? "glass-nav-scrolled" : "glass-nav"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="ClutchD home"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="var(--color-blue-600)" />
            <path
              d="M8 16h16M16 8v16"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="4" fill="white" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            ClutchD
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav
          className="hidden lg:flex lg:items-center lg:gap-6 xl:gap-8"
          aria-label="Main navigation"
        >
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative text-sm font-medium transition-colors ${
                  active
                    ? "text-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-blue-600 transition-transform duration-200 group-hover:scale-x-100"
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Sign in to your account"
          >
            Sign In
          </Link>
          <Link
            href="/solutions/customers"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-blue-700 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            style={{
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            aria-label="Get early access to ClutchD"
          >
            Get Early Access
          </Link>
        </div>
      </div>
    </header>
  );
}
