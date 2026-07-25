export interface Role {
  id: string;
  label: string;
  headline: string;
  benefits: string[];
  cta: string;
  screenshot: string;
}

export const roles: Role[] = [
  {
    id: "driver",
    label: "Driver",
    headline: "Find a mechanic. Get peace of mind.",
    benefits: [
      "Real-time tracking — watch your mechanic arrive",
      "Transparent pricing before any work begins",
      "Secure payments, released when you're satisfied",
      "Service history for every vehicle you own",
    ],
    cta: "Find a Mechanic",
    screenshot: "/images/screenshots/driver-dashboard.png",
  },
  {
    id: "mechanic",
    label: "Mechanic",
    headline: "Your phone is your workshop.",
    benefits: [
      "Job queue with earnings at a glance",
      "Accept or decline — you control your schedule",
      "Customer ratings build your reputation",
      "Get paid faster with instant settlement",
    ],
    cta: "Join as a Mechanic",
    screenshot: "/images/screenshots/mechanic-dashboard.png",
  },
  {
    id: "garage",
    label: "Garage",
    headline: "Enterprise tools for your shop.",
    benefits: [
      "Team management with role-based access",
      "Revenue analytics and forecasting",
      "Appointment calendar with auto-scheduling",
      "Inventory alerts and auto-reorder",
    ],
    cta: "Partner Your Garage",
    screenshot: "/images/screenshots/garage-dashboard.png",
  },
  {
    id: "fleet",
    label: "Fleet",
    headline: "One dashboard for your entire fleet.",
    benefits: [
      "Vehicle grid with live maintenance status",
      "Cost-per-mile analytics across vehicles",
      "Driver assignment and scheduling",
      "Predictive maintenance alerts",
    ],
    cta: "Start Fleet Plan",
    screenshot: "/images/screenshots/fleet-dashboard.png",
  },
];
