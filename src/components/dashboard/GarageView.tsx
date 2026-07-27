const team = [
  { name: "Suresh", role: "Lead Mechanic", status: "online" as const, jobs: 3 },
  { name: "Venkat", role: "Mechanic", status: "online" as const, jobs: 2 },
  { name: "Anita", role: "Service Advisor", status: "online" as const, jobs: 4 },
  { name: "Rajesh", role: "Mechanic", status: "away" as const, jobs: 1 },
];

const alerts = [
  { item: "Brake Pads (set)", stock: 3, min: 10, critical: true },
  { item: "Oil Filter", stock: 8, min: 15, critical: false },
  { item: "Engine Oil 5W30", stock: 12, min: 20, critical: false },
  { item: "Spark Plugs (set)", stock: 6, min: 10, critical: false },
];

export function GarageView() {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div>
            <span className="font-semibold text-slate-900">Precision Garage</span>
            <span className="ml-2 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-medium text-green-600">Open</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Today: ₹12,400</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
              PG
            </div>
          </div>
        </div>

        {/* Two-column content */}
        <div className="flex flex-1 gap-0 overflow-hidden">
          {/* Left — Team */}
          <div className="flex flex-1 flex-col border-r border-slate-100 p-4">
            <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Team — 4 Online
            </span>
            <div className="space-y-2">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
                        {member.name.charAt(0)}
                      </div>
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
                          member.status === "online" ? "bg-green-500" : "bg-amber-400"
                        }`}
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{member.name}</div>
                      <div className="text-xs text-slate-400">{member.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-slate-600">{member.jobs} jobs</div>
                    <div className="text-[10px] text-slate-400">{member.status === "online" ? "Active" : "Away"}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini chart */}
            <div className="mt-4 rounded-xl border border-slate-100 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Revenue — This Week</span>
                <span className="text-xs font-medium text-green-600">+18%</span>
              </div>
              <div className="flex items-end gap-1.5">
                {[40, 55, 45, 70, 60, 80, 65].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-sm bg-primary transition-all"
                      style={{ height: `${h * 0.6}px` }}
                    />
                    <span className="text-[9px] text-slate-400">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Inventory */}
          <div className="hidden w-64 flex-col p-4 md:flex">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Inventory</span>
              <span className="text-[10px] text-amber-600">4 low stock</span>
            </div>
            <div className="space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.item}
                  className={`rounded-xl border p-3 ${
                    alert.critical
                      ? "border-red-200 bg-red-50/50"
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-900">{alert.item}</span>
                    {alert.critical && (
                      <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-medium text-red-600">
                        Critical
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {alert.stock} / {alert.min} min
                    </span>
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${alert.critical ? "bg-red-400" : "bg-amber-400"}`}
                        style={{ width: `${(alert.stock / alert.min) * 100}%` }}
                      />
                    </div>
                  </div>
                  {alert.critical && (
                    <div className="mt-2 rounded bg-primary px-2 py-1 text-center text-[10px] font-medium text-white">
                      Auto-reorder
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
