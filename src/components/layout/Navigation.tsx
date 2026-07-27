"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 hidden lg:block">
      <nav
        className={`mx-auto mt-4 w-max rounded-full border px-6 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border-slate-200 bg-white/80 shadow-sm backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <div className="flex items-center gap-8">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
            {site.name}
          </Link>

          {site.nav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative text-sm transition-colors ${
                  isActive
                    ? "font-medium text-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-blue-600 transition-transform duration-200 group-hover:scale-x-100"
                  style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
              </Link>
            );
          })}

          <Link
            href="/solutions/customers"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:scale-[1.02] hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
