export interface TechFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const technology: TechFeature[] = [
  {
    id: "postgis",
    title: "Real-Time Location Engine",
    description:
      "PostGIS-powered geospatial matching finds the nearest available mechanic within seconds. Location data is indexed and cached for sub-50ms queries.",
    icon: "map",
  },
  {
    id: "websockets",
    title: "Live Tracking Infrastructure",
    description:
      "WebSocket connections provide real-time status updates — from mechanic arrival to job completion. Built on a horizontally scalable event bus.",
    icon: "signal",
  },
  {
    id: "escrow",
    title: "Secure Payment Escrow",
    description:
      "Funds are held in a PCI-compliant escrow account and released only when both parties confirm satisfaction. End-to-end encrypted transactions.",
    icon: "shield",
  },
  {
    id: "marketplace",
    title: "Marketplace Engine",
    description:
      "A real-time inventory and pricing engine powers the parts marketplace. Supplier integrations update stock levels every 60 seconds.",
    icon: "grid",
  },
];
