export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: string;
  popular: boolean;
  features: string[];
  cta: string;
}

export const pricing: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "For drivers who want occasional service.",
    price: 0,
    interval: "month",
    popular: false,
    features: [
      "Find and book mechanics",
      "Real-time arrival tracking",
      "Secure payment escrow",
      "Service history",
      "Email support",
    ],
    cta: "Get Started — It's Free",
  },
  {
    id: "plus",
    name: "Plus",
    description: "For active drivers and independent mechanics.",
    price: 599,
    interval: "month",
    popular: true,
    features: [
      "Everything in Free",
      "Priority matching",
      "Extended service history",
      "Mechanic profile boost",
      "Instant payout (mechanics)",
      "Chat support",
    ],
    cta: "Start Plus",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For garages and growing fleets.",
    price: 1999,
    interval: "month",
    popular: false,
    features: [
      "Everything in Plus",
      "Team management",
      "Revenue analytics",
      "Inventory management",
      "Auto-reorder parts",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Contact Sales",
  },
];
