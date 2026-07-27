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
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easing },
  },
};

export function NavigationMobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      {/* Hamburger / Close button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed right-6 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span className="flex flex-col items-center justify-center">
          <span
            className="block h-0.5 w-5 bg-slate-600 transition-all duration-200"
            style={{
              transform: open ? "rotate(45deg) translateY(4px)" : "none",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          <span
            className="my-1 block h-0.5 w-5 bg-slate-600 transition-all duration-200"
            style={{
              opacity: open ? 0 : 1,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          <span
            className="block h-0.5 w-5 bg-slate-600 transition-all duration-200"
            style={{
              transform: open ? "rotate(-45deg) translateY(-4px)" : "none",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-white/90 backdrop-blur-2xl"
          >
            {/* Nav links */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col items-center justify-center gap-6 px-6"
            >
              {site.nav.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <motion.div key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`text-2xl font-medium transition-colors ${
                        isActive
                          ? "text-blue-600"
                          : "text-slate-700 hover:text-slate-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.3, ease: easing }}
              className="px-6 pb-12"
            >
              <Link
                href="/solutions/customers"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-base font-medium text-white transition-all duration-150 hover:scale-[1.02] hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
