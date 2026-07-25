import { GlassCard } from "./GlassCard";

interface ProductCardProps {
  name: string;
  oem: string;
  price: number;
  currency: string;
  delivery: string;
  inStock: boolean;
  category: string;
  image: string;
}

export function ProductCard({
  name,
  oem,
  price,
  currency,
  delivery,
  inStock,
}: ProductCardProps) {
  return (
    <GlassCard hover className="flex w-56 shrink-0 flex-col p-4">
      <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-surface-elevated">
        <span className="font-display text-4xl text-primary/30">
          {name.charAt(0)}
        </span>
      </div>
      <h4 className="text-sm font-medium text-text-primary">{name}</h4>
      <p className="mt-0.5 text-xs text-text-muted">{oem}</p>
      <div className="mt-auto flex items-center justify-between pt-3">
        <span className="font-display text-lg text-primary">
          {currency}
          {price.toLocaleString()}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs ${
            inStock
              ? "bg-green-500/10 text-green-500"
              : "bg-red-500/10 text-red-500"
          }`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>
      <p className="mt-1 text-xs text-text-muted">Delivery: {delivery}</p>
    </GlassCard>
  );
}
