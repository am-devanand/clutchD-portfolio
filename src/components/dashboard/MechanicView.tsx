const jobs = [
  { customer: "Rahul K.", car: "Hyundai i20", issue: "Brake pad replacement", eta: "2:30 PM", price: "₹1,200", status: "in-progress" as const, urgent: true },
  { customer: "Priya S.", car: "Maruti Swift", issue: "Oil change + filter", eta: "3:15 PM", price: "₹850", status: "upcoming" as const, urgent: false },
  { customer: "Anand M.", car: "Honda City", issue: "AC compressor noise", eta: "4:00 PM", price: "Quote", status: "upcoming" as const, urgent: false },
  { customer: "Deepa R.", car: "Toyota Innova", issue: "Wheel alignment", eta: "5:30 PM", price: "₹600", status: "pending" as const, urgent: false },
];

export function MechanicView() {
  return (
    <div className="flex h-full w-full">
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div>
            <span className="font-semibold text-slate-900">Today&apos;s Jobs</span>
            <span className="ml-2 text-xs text-slate-400">{jobs.length} jobs</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-green-600">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Online
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
              AS
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-0 overflow-hidden rounded-xl border border-border-default">
          {[
            { label: "Today's Earnings", value: "₹3,450", change: "+12%" },
            { label: "Jobs Completed", value: "7", change: "+3 vs yesterday" },
            { label: "Rating", value: "4.8 ★", change: "98% satisfaction" },
          ].map((stat, index) => (
            <div key={stat.label} className={`border border-border-default bg-white p-4 border-b-0 ${index < 2 ? 'border-r border-border-default' : 'border-r-0'}`}>
              <div className="text-xs text-slate-400">{stat.label}</div>
              <div className="mt-0.5 text-lg font-semibold text-slate-900">{stat.value}</div>
              <div className="text-[10px] text-green-600">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Job list */}
        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-2">
            {jobs.map((job) => (
              <div
                key={job.customer}
                className={`rounded-xl border p-4 transition-colors ${
                  job.urgent
                    ? "border-primary/20 bg-blue-50/50"
                    : "border-slate-100 hover:border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                        job.status === "in-progress"
                          ? "bg-blue-500"
                          : job.status === "upcoming"
                            ? "bg-slate-300"
                            : "bg-slate-200"
                      }`}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900">{job.customer}</span>
                        {job.urgent && (
                          <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-600">
                            Urgent
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">{job.car}</div>
                      <div className="mt-0.5 text-sm text-slate-600">{job.issue}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-slate-900">{job.price}</div>
                    <div className="text-xs text-slate-400">{job.eta}</div>
                    {job.status === "in-progress" && (
                      <div className="mt-1 rounded bg-primary px-2 py-0.5 text-[10px] font-medium text-white">
                        In Progress
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="mt-4 rounded-lg border border-dashed border-slate-200 p-3 text-center text-xs text-slate-400">
            New job requests appear here automatically
          </div>
        </div>
      </div>
    </div>
  );
}
