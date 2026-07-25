import type { Metadata } from "next";
import { Instrument_Serif, Onest, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navigation } from "@/components/layout/Navigation";
import { NavigationMobile } from "@/components/layout/NavigationMobile";
import { Footer } from "@/components/layout/Footer";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const body = Onest({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "ClutchD — The Connected Operating System for Automotive Care",
  description:
    "ClutchD connects drivers, mechanics, garages, and fleets on a single platform. Book service, order parts, manage your shop — all in one place.",
  openGraph: {
    title: "ClutchD",
    description:
      "The connected operating system for automotive care.",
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
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="dark"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-background text-text-primary antialiased">
        <ThemeProvider>
          <ScrollIndicator />
          <Navigation />
          <NavigationMobile />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
