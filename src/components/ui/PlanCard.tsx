import { Badge } from "./Badge";
import { Button } from "./Button";
import { GlassCard } from "./GlassCard";

interface PlanCardProps {
  name: string;
  description: string;
  price: number;
  interval: string;
  popular: boolean;
  features: string[];
  cta: string;
}

export function PlanCard({
  name,
  description,
  price,
  interval,
  popular,
  features,
  cta,
}: PlanCardProps) {
  return (
    <GlassCard
      hover
      className={`relative flex flex-col p-6 ${
        popular ? "border-primary/40 shadow-[0_0_24px_rgba(212,160,17,0.12)]" : ""
      }`}
    >
      {popular && (
        <Badge variant="popular" className="absolute -top-2.5 left-1/2 -translate-x-1/2">
          Popular
        </Badge>
      )}

      <h3 className="font-display text-xl text-text-primary">{name}</h3>
      <p className="mt-1 text-sm text-text-secondary">{description}</p>

      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-4xl text-primary">
          ₹{price.toLocaleString()}
        </span>
        <span className="text-sm text-text-muted">/{interval}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
            <span className="mt-0.5 text-primary">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={popular ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        {cta}
      </Button>
    </GlassCard>
  );
}
