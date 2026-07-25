"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagChip } from "@/components/ui/TagChip";
import { ProductCard } from "@/components/ui/ProductCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { products } from "@/data/products";
import { wholesaleTiers } from "@/data/wholesale";

const categories = Array.from(new Set(products.map((p) => p.category)));

function formatQtyRange(minQty: number, maxQty: number | null): string {
  if (maxQty === null) {
    return `${minQty}+ units`;
  }
  return `${minQty}–${maxQty} units`;
}

export function MarketplaceSection() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filteredProducts = products.filter(
    (p) => p.category === activeCategory,
  );

  return (
    <section className="bg-surface px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading subtitle="OEM and aftermarket parts from verified suppliers. Order from your phone, delivered to your door.">
          The parts you need, delivered fast
        </SectionHeading>

        {/* Category filter chips */}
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

        {/* Product cards — scrollable row */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mt-6 overflow-x-auto pb-4"
        >
          <div className="flex gap-4">
            {filteredProducts.map((product) => (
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
            ))}
          </div>
        </motion.div>

        {/* B2B Wholesale callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-16"
        >
          <GlassCard className="p-8">
            <h3 className="font-display text-2xl italic text-primary">
              B2B Wholesale
            </h3>
            <p className="mt-2 text-text-secondary">
              Stock your shop with genuine parts at wholesale prices.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {wholesaleTiers.map((tier) => (
                <div
                  key={tier.label}
                  className="rounded-xl border border-border-subtle bg-background/50 p-5"
                >
                  <p className="font-display text-3xl text-primary">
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
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
