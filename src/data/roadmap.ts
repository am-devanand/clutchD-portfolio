export interface RoadmapPhase {
  id: string;
  name: string;
  status: "launched" | "in-progress" | "upcoming";
  timeline: string;
  description: string;
  features: RoadmapFeature[];
}

export interface RoadmapFeature {
  name: string;
  status: "shipped" | "building" | "exploring";
  description: string;
  votes?: number;
}

export const roadmap: RoadmapPhase[] = [
  {
    id: "phase-1",
    name: "Foundation",
    status: "launched",
    timeline: "Q1-Q2 2026",
    description: "The core platform — booking, payments, and trust infrastructure.",
    features: [
      {
        name: "Mechanic Booking & Matching",
        status: "shipped",
        description: "Find and book vetted mechanics with real-time availability.",
        votes: 1200,
      },
      {
        name: "Real-Time Arrival Tracking",
        status: "shipped",
        description: "Live GPS tracking of your mechanic's ETA.",
        votes: 890,
      },
      {
        name: "Secure Payment Escrow",
        status: "shipped",
        description: "PCI-compliant payments released only on satisfaction.",
        votes: 760,
      },
      {
        name: "Ratings & Reviews",
        status: "shipped",
        description: "Transparent reputation system for all professionals.",
        votes: 540,
      },
    ],
  },
  {
    id: "phase-2",
    name: "Platform",
    status: "in-progress",
    timeline: "Q3-Q4 2026",
    description: "Marketplace, fleet tools, and garage management.",
    features: [
      {
        name: "Parts Marketplace",
        status: "building",
        description: "Order OEM and aftermarket parts with delivery tracking.",
        votes: 980,
      },
      {
        name: "Fleet Management Dashboard",
        status: "building",
        description: "Vehicle tracking, cost analytics, and maintenance scheduling.",
        votes: 670,
      },
      {
        name: "Garage Management Suite",
        status: "building",
        description: "Team mgmt, inventory, scheduling, and revenue analytics.",
        votes: 510,
      },
      {
        name: "Multi-Language Support",
        status: "building",
        description: "Platform available in 8 regional languages.",
        votes: 420,
      },
    ],
  },
  {
    id: "phase-3",
    name: "Intelligence",
    status: "upcoming",
    timeline: "2027+",
    description: "AI diagnostics, predictive systems, and platform expansion.",
    features: [
      {
        name: "AI Diagnostics",
        status: "exploring",
        description: "Snap a photo of a part — AI identifies it and suggests replacements.",
        votes: 1100,
      },
      {
        name: "Predictive Maintenance",
        status: "exploring",
        description: "AI predicts parts failure before it happens. Schedule proactively.",
        votes: 870,
      },
      {
        name: "Insurance API Integration",
        status: "exploring",
        description: "Direct claim filing and approval within the platform.",
        votes: 340,
      },
      {
        name: "B2B White-Label Platform",
        status: "exploring",
        description: "Enterprise-grade platform for automotive chains and OEMs.",
        votes: 290,
      },
    ],
  },
];
