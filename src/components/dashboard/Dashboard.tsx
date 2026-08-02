"use client";

import { DriverView } from "./DriverView";
import { MechanicView } from "./MechanicView";
import { GarageView } from "./GarageView";
import { FleetView } from "./FleetView";
import MarketplaceView from "./MarketplaceView";

export type DashboardView = "driver" | "mechanic" | "garage" | "fleet" | "marketplace";

interface DashboardProps {
  view: DashboardView;
  className?: string;
}

const viewLabels: Record<DashboardView, string> = {
  driver: "Driver App",
  mechanic: "Mechanic App",
  garage: "Garage Dashboard",
  fleet: "Fleet Dashboard",
  marketplace: "Parts Marketplace",
};

export function Dashboard({ view, className = "" }: DashboardProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card ${className}`}
      style={{ height: "min(75vh, 680px)", maxHeight: "680px" }}
    >
      {/* Dashboard chrome indicator */}
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="mx-auto text-[10px] font-medium text-slate-400">
          {viewLabels[view]}
        </div>
        <div className="w-10" />
      </div>

      {/* View content */}
      <div className="h-[calc(100%-36px)] min-h-[200px]">
        {view === "driver" && <DriverView />}
        {view === "mechanic" && <MechanicView />}
        {view === "garage" && <GarageView />}
        {view === "fleet" && <FleetView />}
        {view === "marketplace" && <MarketplaceView />}
      </div>
    </div>
  );
}
