"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagChip } from "@/components/ui/TagChip";
import { ProductCard } from "@/components/ui/ProductCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerReveal, StaggerItem } from "@/components/animations/StaggerReveal";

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
    image: "/images/products/brake-pads.jpg",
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
    image: "/images/products/oil-filter.jpg",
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
    image: "/images/products/spark-plugs.jpg",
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
    image: "/images/products/battery.jpg",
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
    image: "/images/products/shock-absorbers.jpg",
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
    image: "/images/products/air-filter.jpg",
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
    image: "/images/products/timing-belt.jpg",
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
    image: "/images/products/wiper-blades.jpg",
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
    image: "/images/products/headlight.jpg",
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
    image: "/images/products/coolant.jpg",
  },
];

const wholesaleTiers = [
  { minQty: 10, maxQty: 49, discountPercent: 15, label: "Starter" },
  { minQty: 50, maxQty: 199, discountPercent: 25, label: "Volume" },
  { minQty: 200, maxQty: null, discountPercent: 40, label: "Enterprise" },
];

const categories = Array.from(new Set(products.map((p) => p.category)));

function formatQtyRange(minQty: number, maxQty: number | null): string {
  if (maxQty === null) return `${minQty}+ units`;
  return `${minQty}–${maxQty} units`;
}

export function MarketplaceSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filteredProducts = products.filter(
    (p) => p.category === activeCategory,
  );

  return (
    <section className="bg-slate-50 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <StaggerReveal>
          <StaggerItem>
            <SectionHeading subtitle="OEM and aftermarket parts from verified suppliers. Order from your phone, delivered to your door.">
              Parts Marketplace
            </SectionHeading>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 inline-flex flex-wrap gap-2">
              {categories.map((category) => (
                <TagChip
                  key={category}
                  label={category}
                  active={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                />
              ))}
            </div>
          </StaggerItem>
        </StaggerReveal>

        {/* Product cards — scrollable row with AnimatePresence transitions */}
        <div className="mt-6 overflow-x-auto pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-4"
            >
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    oem={product.oem}
                    price={product.price}
                    currency={product.currency}
                    delivery={product.delivery}
                    inStock={product.inStock}
                    category={product.category}
                    image={product.image}
                  />
                ))
              ) : (
                <p className="w-full py-8 text-center text-sm text-slate-400">
                  No products in this category yet.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* B2B Wholesale callout */}
        <StaggerReveal>
          <StaggerItem>
            <div className="mt-16">
              <GlassCard className="p-8">
                <h3 className="font-semibold text-2xl text-slate-900">
                  B2B Wholesale
                </h3>
                <p className="mt-2 text-text-secondary">
                  Stock your shop with genuine parts at wholesale prices.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {wholesaleTiers.map((tier) => (
                    <div
                      key={tier.label}
                      className="rounded-xl border border-border-subtle bg-background/50 p-5 transition-all duration-250 hover:-translate-y-0.5 hover:border-primary/30"
                    >
                      <p className="font-semibold text-3xl text-primary">
                        {tier.discountPercent}%
                      </p>
                      <p className="mt-1 text-sm font-medium text-text-primary">
                        {tier.label}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">
                        {formatQtyRange(tier.minQty, tier.maxQty)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <Link
                    href="/marketplace"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-6 py-3 text-sm text-primary transition-all duration-300 hover:border-primary/60 hover:bg-blue-50 hover:shadow-[0_0_24px_rgba(37,99,235,0.12)]"
                  >
                    Browse full marketplace
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </GlassCard>
            </div>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
