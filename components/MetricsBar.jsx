import { BriefcaseBusiness, Clock3, MessagesSquare } from "lucide-react";

const metricConfig = [
  { label: "Total Applications", key: "total", icon: BriefcaseBusiness, tone: "bg-ocean text-white" },
  { label: "Interviews Secured", key: "interviews", icon: MessagesSquare, tone: "bg-coral text-white" },
  { label: "Pending Responses", key: "pending", icon: Clock3, tone: "bg-gold text-ink" }
];

export function MetricsBar({ metrics }) {
  return (
    <section className="grid gap-3 md:grid-cols-3">
      {metricConfig.map(({ label, key, icon: Icon, tone }) => (
        <div key={key} className="flex items-center gap-4 rounded-lg border border-ink/10 bg-white/82 p-4 shadow-sm">
          <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${tone}`}>
            <Icon size={21} />
          </div>
          <div>
            <p className="text-sm text-ink/62">{label}</p>
            <p className="text-3xl font-semibold leading-tight">{metrics[key]}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
