import { CircleDot, Send, Sparkles, Trophy, XCircle } from "lucide-react";
import { statuses } from "@/data/mockApplications";
import { JobCard } from "@/components/JobCard";

const columnIcons = {
  Wishlist: Sparkles,
  Applied: Send,
  Interviewing: CircleDot,
  Offer: Trophy,
  Rejected: XCircle
};

const descriptions = {
  Wishlist: "Roles you want to apply for",
  Applied: "Sent applications waiting for reply",
  Interviewing: "Screens, tests, and interviews",
  Offer: "Offers received",
  Rejected: "Closed or declined roles"
};

export function KanbanBoard({ applications, onStatusChange, onDelete }) {
  return (
    <section className="overflow-x-auto pb-3 scrollbar-thin">
      <div className="grid min-w-[980px] grid-cols-5 gap-4">
        {statuses.map((status) => {
          const Icon = columnIcons[status];
          const items = applications.filter((item) => item.status === status);

          return (
            <div key={status} className="rounded-lg border border-ink/10 bg-white/54 p-3">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="flex items-center gap-2 text-sm font-semibold">
                    <Icon size={17} />
                    {status}
                  </h2>
                  <p className="mt-1 text-xs text-ink/52">{descriptions[status]}</p>
                </div>
                <span className="grid h-7 min-w-7 place-items-center rounded-md bg-ink px-2 text-xs font-semibold text-white">
                  {items.length}
                </span>
              </div>
              <div className="grid gap-3">
                {items.map((application) => (
                  <JobCard
                    key={application.id}
                    application={application}
                    statuses={statuses}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                  />
                ))}
                {items.length === 0 && (
                  <div className="rounded-lg border border-dashed border-ink/16 bg-white/60 p-4 text-sm text-ink/52">
                    No applications here yet.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
