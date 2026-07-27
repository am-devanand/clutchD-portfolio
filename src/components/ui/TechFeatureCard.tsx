import { GlassCard } from "./GlassCard";

interface TechFeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export function TechFeatureCard({
  title,
  description,
}: TechFeatureCardProps) {
  return (
    <GlassCard hover className="flex flex-col p-6">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-glow">
        <div className="h-5 w-5 rounded-sm border border-primary" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
        Learn more →
      </span>
    </GlassCard>
  );
}
