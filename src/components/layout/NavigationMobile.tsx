"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { site } from "@/data/site";

const easing: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: easing },
  },
};

export function NavigationMobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="lg:hidden">
      {/* Hamburger / Close button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 4l12 12M16 4L4 16"
              stroke="var(--color-slate-900)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 5h14"
              stroke="var(--color-slate-900)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M3 10h14"
              stroke="var(--color-slate-900)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M3 15h14"
              stroke="var(--color-slate-900)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-white/80 backdrop-blur-2xl"
          >
            {/* Nav links */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col items-center justify-center gap-6 px-6"
            >
              {site.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <motion.div key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`text-2xl font-medium transition-colors ${
                        active
                          ? "text-blue-600"
                          : "text-slate-700 hover:text-slate-900"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.3, ease: easing }}
              className="flex flex-col gap-3 px-6 pb-12"
            >
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-base font-medium text-slate-700 transition-all duration-150 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Sign in to your account"
              >
                Sign In
              </Link>
              <Link
                href="/solutions/customers"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-base font-medium text-white transition-all duration-150 hover:bg-blue-700 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                aria-label="Get early access to ClutchD"
              >
                Get Early Access
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
