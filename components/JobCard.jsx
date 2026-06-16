import { CalendarDays, ExternalLink, Trash2 } from "lucide-react";

const statusStyles = {
  Wishlist: "bg-mint text-ink",
  Applied: "bg-ocean text-white",
  Interviewing: "bg-gold text-ink",
  Offer: "bg-emerald-600 text-white",
  Rejected: "bg-zinc-500 text-white"
};

export function JobCard({ application, statuses, onStatusChange, onDelete }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-panel">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold leading-tight">{application.company}</h3>
          <p className="mt-1 text-sm text-ink/70">{application.title}</p>
        </div>
        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${statusStyles[application.status]}`}>
          {application.status}
        </span>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-ink/64">
        <p className="flex items-center gap-2">
          <CalendarDays size={15} />
          {new Date(application.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}
        </p>
        <p className="flex items-center gap-2">
          <ExternalLink size={15} />
          {application.source}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
        <label className="block text-xs font-semibold uppercase tracking-wide text-ink/52">
          Move status
          <select
            value={application.status}
            onChange={(event) => onStatusChange(application.id, event.target.value)}
            className="mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2 text-sm font-medium normal-case tracking-normal outline-none focus:border-ocean"
          >
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => onDelete(application.id)}
          title="Delete application"
          className="mt-5 grid h-10 w-10 place-items-center rounded-md border border-ink/12 text-ink/62 hover:bg-paper hover:text-ink"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
