const vehicles = [
  { name: "Tata Ace", plate: "TN 01 AB 1234", driver: "Manoj K.", status: "on-route" as const, nextService: "Aug 15", utilization: 92 },
  { name: "Ashok Leyland", plate: "TN 01 CD 5678", driver: "Sundar R.", status: "service-due" as const, nextService: "Overdue", utilization: 78 },
  { name: "Mahindra Bolero", plate: "TN 01 EF 9012", driver: "Kumar P.", status: "on-route" as const, nextService: "Sep 02", utilization: 85 },
  { name: "Tata 407", plate: "TN 01 GH 3456", driver: "Vel M.", status: "idle" as const, nextService: "Aug 28", utilization: 45 },
  { name: "Eicher Pro", plate: "TN 01 IJ 7890", driver: "Dinesh S.", status: "on-route" as const, nextService: "Sep 10", utilization: 88 },
];

const alertsList = [
  { vehicle: "Ashok Leyland", issue: "Service overdue by 12 days", severity: "critical" as const },
  { vehicle: "Tata 407", issue: "Brake inspection due in 3 days", severity: "warning" as const },
  { vehicle: "Mahindra Bolero", issue: "Oil change at 85% life", severity: "info" as const },
];

export function FleetView() {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div>
            <span className="font-semibold text-slate-900">Fleet Overview</span>
            <span className="ml-2 text-xs text-slate-400">{vehicles.length} vehicles</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-red-600">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              1 service overdue
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
              FM
            </div>
          </div>
        </div>

        <div className="flex flex-1 gap-0 overflow-hidden">
          {/* Vehicle list */}
          <div className="flex flex-1 flex-col p-4">
            <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1">● On Route</span>
              <span className="flex items-center gap-1">● Service Due</span>
              <span className="flex items-center gap-1">○ Idle</span>
            </div>
            <div className="space-y-2">
              {vehicles.map((v) => (
                <div
                  key={v.plate}
                  className={`rounded-xl border p-3 ${
                    v.status === "service-due"
                      ? "border-red-200 bg-red-50/50"
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          v.status === "on-route"
                            ? "bg-green-500"
                            : v.status === "service-due"
                              ? "bg-red-500"
                              : "bg-slate-300"
                        }`}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-900">{v.name}</span>
                          <span className="text-xs text-slate-400">{v.plate}</span>
                        </div>
                        <div className="text-xs text-slate-400">Driver: {v.driver}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-xs font-medium ${
                          v.status === "service-due"
                            ? "text-red-600"
                            : v.status === "on-route"
                              ? "text-green-600"
                              : "text-slate-400"
                        }`}
                      >
                        {v.status === "on-route" ? "On Route" : v.status === "service-due" ? "Service Due" : "Idle"}
                      </div>
                      <div className="text-xs text-slate-400">Service: {v.nextService}</div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${v.utilization > 80 ? "bg-green-500" : v.utilization > 60 ? "bg-amber-400" : "bg-slate-300"}`}
                        style={{ width: `${v.utilization}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{v.utilization}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts panel */}
          <div className="hidden w-60 flex-col border-l border-slate-100 p-4 md:flex">
            <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Alerts</span>
            <div className="space-y-2">
              {alertsList.map((alert) => (
                <div
                  key={alert.vehicle}
                  className={`rounded-xl border p-3 ${
                    alert.severity === "critical"
                      ? "border-red-200 bg-red-50/50"
                      : alert.severity === "warning"
                        ? "border-amber-200 bg-amber-50/50"
                        : "border-blue-100 bg-blue-50/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        alert.severity === "critical"
                          ? "bg-red-500"
                          : alert.severity === "warning"
                            ? "bg-amber-500"
                            : "bg-blue-500"
                      }`}
                    />
                    <span className="text-xs font-medium text-slate-900">{alert.vehicle}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{alert.issue}</p>
                  {alert.severity === "critical" && (
                    <div className="mt-2 rounded bg-primary px-2 py-1 text-center text-[10px] font-medium text-white">
                      Schedule Service
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Fleet stat */}
            <div className="mt-auto rounded-xl border border-slate-100 p-4">
              <div className="text-xs text-slate-400">Fleet Utilization</div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">78%</div>
              <div className="mt-1 text-[10px] text-green-600">↑ 12% this month</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
