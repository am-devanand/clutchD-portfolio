export interface MarketStat {
  value: string;
  label: string;
}

export interface TeamMember {
  name: string;
  title: string;
  background: string;
  photo: string;
}

export const marketStats: MarketStat[] = [
  { value: "1.2B", label: "Vehicles worldwide" },
  { value: "$700B+", label: "Auto repair market" },
  { value: "90%", label: "Shops are independent" },
];

export const tractionMetrics = {
  revenueGrowth: "3x YoY",
  activeMechanics: "2,500+",
  citiesCovered: "200+",
  completedServices: "10,000+",
};

export const competitivePositioning = [
  {
    competitor: "Generalist platforms (TaskRabbit, Thumbtack)",
    advantage:
      "Automotive-specific — mechanics aren't 'handymen.' Every feature is built for the workflow of vehicle service.",
  },
  {
    competitor: "Legacy booking tools",
    advantage:
      "Built for the full workflow, not generic e-commerce. Booking, parts, payments, and management in one system.",
  },
  {
    competitor: "Parts-only marketplaces (RockAuto)",
    advantage:
      "Bookings + parts in one ecosystem. Parts arrive before the car does because they're ordered as part of the service.",
  },
  {
    competitor: "Fleet-only software (Samsara)",
    advantage:
      "Multi-sided platform — drivers, mechanics, garages, and fleets on a single network. Data flows across all sides.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Dharaneesh U",
    title: "Founder & CEO",
    background:
      "Built the first version of ClutchD after watching a mechanic drive 40 km on a Sunday to help a stranded student — and refuse payment.",
    photo: "/images/team/dharaneesh.jpg",
  },
  {
    name: "Dev Anand S",
    title: "Co-Founder & CTO",
    background:
      "Architected the real-time matching engine and marketplace infrastructure. Previously built large-scale distributed systems.",
    photo: "/images/team/dev.jpg",
  },
  {
    name: "Harikrishnan V",
    title: "Lead Engineer",
    background:
      "Owns the driver and mechanic booking pipeline. Focus on reliability, latency, and developer experience.",
    photo: "/images/team/harikrishnan.jpg",
  },
];
