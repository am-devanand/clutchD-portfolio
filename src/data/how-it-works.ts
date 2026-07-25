export interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export const steps: Step[] = [
  {
    number: 1,
    title: "Tell us what you need",
    description:
      "Describe your issue, set your location, and choose a time. ClutchD matches you with the right professional for the job.",
    icon: "request",
  },
  {
    number: 2,
    title: "Get matched instantly",
    description:
      "See nearby mechanics with ratings, pricing, and availability. Choose the best fit or let our algorithm recommend one.",
    icon: "match",
  },
  {
    number: 3,
    title: "Track, pay, and relax",
    description:
      "Watch your mechanic arrive in real time. Pay securely through the app. Funds release when you're satisfied.",
    icon: "complete",
  },
];
