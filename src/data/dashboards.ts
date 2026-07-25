export interface DashboardEntry {
  roleId: string;
  roleLabel: string;
  headline: string;
  features: string[];
  metric: { label: string; value: string };
  testimonial: string;
  screenshot: string;
}

export const dashboards: DashboardEntry[] = [
  {
    roleId: "driver",
    roleLabel: "Driver",
    headline: "Request help. Track arrival. Pay securely.",
    features: [
      "Map view with nearby mechanics and ETAs",
      "Service history with itemized receipts",
      "One-tap request for repeat services",
      "Rating system to recognize great work",
    ],
    metric: { label: "Average response time", value: "< 15 min" },
    testimonial:
      "My car broke down at 11 PM. Within 20 minutes, a mechanic was there.",
    screenshot: "/images/screenshots/driver-dashboard.png",
  },
  {
    roleId: "mechanic",
    roleLabel: "Mechanic",
    headline: "Your schedule. Your rates. Your business.",
    features: [
      "Job queue with accept/decline controls",
      "Earnings counter with daily/weekly/monthly views",
      "Customer ratings and review history",
      "Instant payout to your bank account",
    ],
    metric: { label: "Average mechanic earnings", value: "₹45k/mo" },
    testimonial:
      "I used to spend hours quoting on WhatsApp. Now my calendar fills itself.",
    screenshot: "/images/screenshots/mechanic-dashboard.png",
  },
  {
    roleId: "garage",
    roleLabel: "Garage",
    headline: "Run your shop like a business.",
    features: [
      "Team management with role-based permissions",
      "Revenue charts with forecasting",
      "Appointment calendar with auto-scheduling",
      "Inventory alerts and automatic reorder",
    ],
    metric: { label: "Revenue increase for partners", value: "+40%" },
    testimonial:
      "We went from whiteboards to a digital shop floor. Revenue is up 40%.",
    screenshot: "/images/screenshots/garage-dashboard.png",
  },
  {
    roleId: "fleet",
    roleLabel: "Fleet",
    headline: "One pane of glass for every vehicle.",
    features: [
      "Vehicle grid with live maintenance status",
      "Cost-per-mile and cost-per-vehicle analytics",
      "Driver assignment and scheduling tools",
      "Predictive maintenance with automated alerts",
    ],
    metric: { label: "Average downtime reduction", value: "-52%" },
    testimonial:
      "Managing 80 vehicles used to mean spreadsheets and firefighting. Not anymore.",
    screenshot: "/images/screenshots/fleet-dashboard.png",
  },
];
