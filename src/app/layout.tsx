import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Navigation } from "@/components/layout/Navigation";
import { NavigationMobile } from "@/components/layout/NavigationMobile";
import { Footer } from "@/components/layout/Footer";
import { LoadingIntro } from "@/components/loading/LoadingIntro";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "ClutchD — The Operating System for Automotive Care",
  description:
    "ClutchD connects drivers, mechanics, garages, and fleets on a single platform. Book service, order parts, manage your shop — all in one place.",
  openGraph: {
    title: "ClutchD — The Operating System for Automotive Care",
    description:
      "Book service, order parts, manage your shop — all in one place.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-background text-text-primary antialiased">
        <MotionConfig reducedMotion="user">
          <LoadingIntro />
          <Navigation />
          <NavigationMobile />
          <main>{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
