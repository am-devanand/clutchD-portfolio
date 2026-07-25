"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { site } from "@/data/site";

export function NavigationMobile() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-8 w-8 items-center justify-center text-text-muted"
        aria-label="Toggle menu"
      >
        <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
          <line
            x1={3}
            y1={open ? 10 : 6}
            x2={17}
            y2={open ? 10 : 6}
            stroke="currentColor"
            strokeWidth={1.5}
            className="transition-all"
          />
          {!open && (
            <line x1={3} y1={14} x2={17} y2={14} stroke="currentColor" strokeWidth={1.5} />
          )}
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-16 border-b border-border-subtle bg-background px-6 pb-6 pt-4 backdrop-blur-lg"
          >
            <div className="flex flex-col gap-4">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-text-muted transition-colors hover:text-text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/solutions/customers"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-button bg-primary px-4 py-2.5 text-sm font-medium text-white"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
