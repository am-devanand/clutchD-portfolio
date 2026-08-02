import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = {
  title: "Sign In — ClutchD",
  description:
    "Sign in to your ClutchD account. Access your dashboard, manage bookings, and track service requests.",
};

export default function SignInPage() {
  return (
    <>
      {/* DEMO BADGE */}
      <div className="fixed top-4 right-4 z-50 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-text-muted shadow-card">
        Demo
      </div>

      {/* HERO */}
      <section className="bg-background px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="A static shell for demonstration purposes only.">
            Sign In
          </SectionHeading>
          <p className="mt-4 text-center text-lg text-text-secondary">
            Email and password fields below are non-functional — no data is submitted.
          </p>
        </div>
      </section>

      {/* SIGN-IN FORM */}
      <section className="bg-surface px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-md">
            <GlassCard className="p-8">
              <div className="space-y-6">
                {/* Email */}
                <div>
                  <label
                    htmlFor="signin-email"
                    className="block text-sm font-medium text-text-primary"
                  >
                    Email
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-button border border-border-default bg-white px-4 py-3 text-base text-text-primary placeholder-text-muted outline-none transition-colors focus:border-primary"
                    autoComplete="email"
                    readOnly
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="signin-password"
                    className="block text-sm font-medium text-text-primary"
                  >
                    Password
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    placeholder="Enter your password"
                    className="mt-2 block w-full rounded-button border border-border-default bg-white px-4 py-3 text-base text-text-primary placeholder-text-muted outline-none transition-colors focus:border-primary"
                    autoComplete="current-password"
                    readOnly
                  />
                </div>

                {/* Submit button — non-functional */}
                <button
                  type="button"
                  className="w-full rounded-button bg-primary px-6 py-3.5 text-base font-medium text-white transition-all duration-150 hover:bg-primary-dark active:scale-[0.98]"
                  disabled
                >
                  Sign In
                </button>

                <p className="text-center text-xs text-text-muted">
                  This is a demo page. No authentication is performed.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading subtitle="What you would see after signing in.">
            What Awaits You
          </SectionHeading>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Dashboard",
                desc: "Real-time overview of your bookings, service history, and account settings.",
              },
              {
                title: "Service Requests",
                desc: "Track active requests, view status updates, and manage ongoing jobs.",
              },
              {
                title: "Payments",
                desc: "Secure payment processing with transparent pricing and escrow protection.",
              },
            ].map((item) => (
              <GlassCard key={item.title} hover className="p-6">
                <h3 className="font-display text-lg text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {item.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
