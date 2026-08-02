import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal } from "@/components/animations/StaggerReveal";

const products = [
  {
    id: "p1",
    name: "Brake Pad Set — Ceramic",
    oem: "BPS-4401-C",
    price: 2499,
    currency: "₹",
    delivery: "2-4 hrs",
    inStock: true,
    category: "Brakes",
  },
  {
    id: "p2",
    name: "Oil Filter — Premium",
    oem: "OF-8829-P",
    price: 599,
    currency: "₹",
    delivery: "1-2 hrs",
    inStock: true,
    category: "Filters",
  },
  {
    id: "p3",
    name: "Spark Plug Set Iridium",
    oem: "SP-6614-I",
    price: 1899,
    currency: "₹",
    delivery: "3-5 hrs",
    inStock: true,
    category: "Electrical",
  },
  {
    id: "p4",
    name: "Battery — 12V 60Ah",
    oem: "BT-560-12V",
    price: 5499,
    currency: "₹",
    delivery: "2-3 hrs",
    inStock: true,
    category: "Electrical",
  },
  {
    id: "p5",
    name: "Shock Absorber Set",
    oem: "SA-4022-R",
    price: 8999,
    currency: "₹",
    delivery: "4-6 hrs",
    inStock: false,
    category: "Suspension",
  },
  {
    id: "p6",
    name: "Air Filter — High Flow",
    oem: "AF-7712-H",
    price: 1299,
    currency: "₹",
    delivery: "1-2 hrs",
    inStock: true,
    category: "Filters",
  },
  {
    id: "p7",
    name: "Timing Belt Kit",
    oem: "TB-3309-K",
    price: 4499,
    currency: "₹",
    delivery: "5-8 hrs",
    inStock: true,
    category: "Engine",
  },
  {
    id: "p8",
    name: "Wiper Blade Set",
    oem: "WB-2211-S",
    price: 799,
    currency: "₹",
    delivery: "1 hr",
    inStock: true,
    category: "Accessories",
  },
  {
    id: "p9",
    name: "Headlight Assembly — LED",
    oem: "HL-9080-L",
    price: 6999,
    currency: "₹",
    delivery: "3-5 hrs",
    inStock: true,
    category: "Electrical",
  },
  {
    id: "p10",
    name: "Radiator Coolant 5L",
    oem: "RC-5500-C",
    price: 1499,
    currency: "₹",
    delivery: "2 hrs",
    inStock: true,
    category: "Engine",
  },
];

const wholesaleTiers = [
  { minQty: 10, maxQty: 49, discountPercent: 15, label: "Starter" },
  { minQty: 50, maxQty: 199, discountPercent: 25, label: "Volume" },
  { minQty: 200, maxQty: null, discountPercent: 40, label: "Enterprise" },
];

const wholesaleCategories = [
  { id: "brakes", label: "Brakes", retailPrice: 2499, wholesalePrice: 1874 },
  { id: "filters", label: "Filters", retailPrice: 599, wholesalePrice: 449 },
  { id: "electrical", label: "Electrical", retailPrice: 1899, wholesalePrice: 1424 },
  { id: "suspension", label: "Suspension", retailPrice: 8999, wholesalePrice: 6749 },
  { id: "engine", label: "Engine", retailPrice: 4499, wholesalePrice: 3374 },
];

export const metadata: Metadata = {
  title: "Parts Marketplace — ClutchD",
  description:
    "Browse OEM and aftermarket auto parts with B2B wholesale pricing. Stock your shop with genuine parts delivered fast.",
  openGraph: {
    title: "Parts Marketplace — ClutchD",
    description:
      "Browse OEM and aftermarket auto parts with B2B wholesale pricing. Stock your shop with genuine parts delivered fast.",
    siteName: "ClutchD",
    type: "website",
  },
};

export default function MarketplacePage() {
  return (
    <>
      {/* A — HERO */}
      <StaggerReveal>
        <section className="py-24 lg:py-32 bg-background">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-6">
            <nav className="mb-8 flex items-center gap-1 text-sm">
              <Link
                href="/"
                className="text-text-muted transition-colors hover:text-text-primary"
              >
                Home
              </Link>
              <span className="text-text-muted"> / Marketplace</span>
            </nav>
            <h1 className="font-display text-4xl italic text-text-primary md:text-5xl">
              Parts Marketplace
            </h1>
            <p className="mt-3 text-lg text-text-secondary">
              OEM and aftermarket parts delivered to your door.
            </p>
          </div>
        </section>
      </StaggerReveal>

      {/* B — ALL PRODUCTS GALLERY */}
      <section className="py-24 bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-6">
          <StaggerReveal>
            <SectionHeading
              subtitle="Everything you need to keep your vehicle on the road."
            >
              Browse Parts
            </SectionHeading>
          </StaggerReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <StaggerReveal key={product.id} delay={0.05}>
              <GlassCard
                className="flex flex-col p-5"
                hover
              >
                {/* Image placeholder */}
                <div className="flex h-40 items-center justify-center rounded-lg bg-surface-elevated">
                  <span className="font-display text-4xl text-primary/30">
                    {product.name.charAt(0)}
                  </span>
                </div>

                {/* Name */}
                <h3 className="mt-3 text-sm font-medium text-text-primary">
                  {product.name}
                </h3>

                {/* OEM */}
                <p className="text-xs text-text-muted">{product.oem}</p>

                {/* Price row */}
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="font-display text-lg text-primary">
                    {product.currency}
                    {product.price.toLocaleString()}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      product.inStock
                        ? "bg-blue-500/10 text-blue-500"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                {/* Delivery */}
                <p className="mt-1 text-xs text-text-muted">
                  {product.delivery}
                </p>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* C — B2B WHOLESALE */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-6">
          <StaggerReveal>
            <SectionHeading subtitle="Stock your shop with genuine parts at wholesale prices.">
              B2B Wholesale
            </SectionHeading>
          </StaggerReveal>

          {/* Tier cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {wholesaleTiers.map((tier) => (
              <StaggerReveal key={tier.label} delay={0.08}>
              <GlassCard
                className="border-l-4 border-primary/40 p-6 text-center"
              >
                <p className="text-sm font-medium uppercase tracking-wider text-text-muted">
                  {tier.label}
                </p>
                <p className="mt-2 font-display text-5xl text-primary">
                  {tier.discountPercent}%
                </p>
                <p className="text-xs text-text-muted">OFF</p>
                <p className="mt-4 text-sm text-text-secondary">
                  {tier.maxQty === null
                    ? `${tier.minQty}+ units`
                    : `${tier.minQty}–${tier.maxQty} units`}
                </p>
              </GlassCard>
              </StaggerReveal>
            ))}
          </div>

          {/* Comparison table */}
          <StaggerReveal delay={0.2}>
          <div className="mt-16">
            <h3 className="text-left font-display text-2xl italic text-text-primary">
              Sample Wholesale Pricing
            </h3>

            <div className="mt-6 overflow-hidden rounded-glass border border-border-subtle bg-surface/80 backdrop-blur-md">
              {/* Header row */}
              <div className="grid grid-cols-4 gap-4 bg-surface-elevated px-6 py-3 text-sm font-medium text-text-muted">
                <div>Category</div>
                <div>Retail Price</div>
                <div>Wholesale Price</div>
                <div>You Save</div>
              </div>

              {/* Data rows */}
              {wholesaleCategories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={`grid grid-cols-4 gap-4 px-6 py-3 text-sm ${
                    idx % 2 === 1 ? "bg-background/50" : ""
                  }`}
                >
                  <span className="text-text-primary">{cat.label}</span>
                  <span className="text-text-muted line-through">
                    ₹{cat.retailPrice.toLocaleString()}
                  </span>
                  <span className="font-medium text-primary">
                    ₹{cat.wholesalePrice.toLocaleString()}
                  </span>
                  <span className="text-blue-500">
                    ₹
                    {(cat.retailPrice - cat.wholesalePrice).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
          </StaggerReveal>
        </div>
      </section>

      {/* D — CTA */}
      <StaggerReveal>
      <section className="bg-surface py-20 text-left">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-6">
          <h2 className="font-display text-3xl italic text-text-primary">
            Ready to order?
          </h2>
          <div className="mt-8 flex justify-center">
            <a
              href="/solutions/garages"
              className="inline-block rounded-button bg-primary px-8 py-3.5 text-base font-medium text-white transition-all hover:bg-primary-dark"
            >
              Start Wholesale Ordering
            </a>
          </div>
        </div>
      </section>
      </StaggerReveal>
    </>
  );
}
