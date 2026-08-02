const mechanics = [
  { name: "QuickFix Auto", rating: 4.8, eta: "8 min", price: "₹850", distance: "1.2 km", available: true },
  { name: "Raj's Garage", rating: 4.6, eta: "14 min", price: "₹650", distance: "2.1 km", available: true },
  { name: "Precision Motors", rating: 4.9, eta: "22 min", price: "₹1,200", distance: "3.5 km", available: false },
];

export function DriverView() {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400">
            <span className="text-slate-300">⌕</span>
            Find a mechanic near...
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
            RK
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 gap-0 overflow-hidden">
          {/* Map area */}
          <div className="relative flex flex-1 items-center justify-center bg-blue-50/30">
            {/* Minimal map illustration */}
            <svg viewBox="0 0 400 300" className="h-full w-full p-4" preserveAspectRatio="xMidYMid meet">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={`h${i}`} x1={0} y1={i * 75} x2={400} y2={i * 75} stroke="#e2e8f0" strokeWidth={0.5} />
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={300} stroke="#e2e8f0" strokeWidth={0.5} />
              ))}
              {/* Roads */}
              <path d="M0 150 Q100 120 200 150 Q300 180 400 150" stroke="#cbd5e1" strokeWidth={2} fill="none" />
              <path d="M200 0 Q220 75 200 150 Q180 225 200 300" stroke="#cbd5e1" strokeWidth={2} fill="none" />
              {/* Pin markers */}
              <g transform="translate(180, 130)">
                <circle cx={0} cy={-8} r={6} fill="#2563eb" />
                <path d="M0 -2 L-4 8 L4 8 Z" fill="#2563eb" />
              </g>
              <g transform="translate(260, 160)">
                <circle cx={0} cy={-8} r={6} fill="#2563eb" />
                <path d="M0 -2 L-4 8 L4 8 Z" fill="#2563eb" />
              </g>
              <g transform="translate(140, 120)" className="animate-pulse">
                <circle cx={0} cy={-8} r={6} fill="#059669" />
                <path d="M0 -2 L-4 8 L4 8 Z" fill="#059669" />
              </g>
              {/* User location */}
              <circle cx={200} cy={150} r={4} fill="#2563eb" />
              <circle cx={200} cy={150} r={10} fill="rgba(37,99,235,0.15)" />
            </svg>

            {/* Selected mechanic card overlay */}
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-slate-200 bg-white p-4 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">QuickFix Auto</span>
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-600">
                      Available
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                    <span>★ {mechanics[0].rating}</span>
                    <span>{mechanics[0].eta} away</span>
                    <span>{mechanics[0].distance}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Engine diagnostic • Brake inspection</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-slate-900">{mechanics[0].price}</div>
                  <div className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white">Request</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mechanic list panel */}
          <div className="hidden w-56 flex-col gap-2 border-l border-slate-100 bg-white p-3 md:flex">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Nearby</span>
            {mechanics.map((m, i) => (
              <div
                key={m.name}
                className={`rounded-lg border p-3 transition-colors ${
                  i === 0 ? "border-primary/30 bg-blue-50" : "border-transparent hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900">{m.name}</span>
                  <span className={`text-xs ${m.available ? "text-green-600" : "text-slate-400"}`}>
                    {m.available ? "●" : "○"}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  <span>★ {m.rating}</span>
                  <span>{m.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
