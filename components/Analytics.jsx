import { BarChart3 } from "lucide-react";
import { statuses } from "@/data/mockApplications";

export function Analytics({ applications }) {
  const max = Math.max(1, ...statuses.map((status) => applications.filter((item) => item.status === status).length));

  return (
    <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-semibold">
        <BarChart3 size={22} />
        Analytics
      </h2>
      <div className="mt-5 grid gap-4">
        {statuses.map((status) => {
          const count = applications.filter((item) => item.status === status).length;
          return (
            <div key={status} className="grid gap-2 sm:grid-cols-[120px_1fr_40px] sm:items-center">
              <span className="text-sm font-semibold">{status}</span>
              <div className="h-3 overflow-hidden rounded-full bg-paper">
                <div className="h-full rounded-full bg-coral" style={{ width: `${(count / max) * 100}%` }} />
              </div>
              <span className="text-sm font-semibold text-ink/70">{count}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
