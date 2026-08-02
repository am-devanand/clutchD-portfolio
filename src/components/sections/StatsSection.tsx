import { StatCounter } from "@/components/ui/StatCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats } from "@/data/stats";

export function StatsSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading subtitle="Real numbers from real people keeping the country moving.">
          India&apos;s largest automotive care network
        </SectionHeading>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <GlassCard key={stat.label} className="p-6">
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                label={stat.label}
              />
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
