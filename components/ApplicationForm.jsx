"use client";

import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { statuses } from "@/data/mockApplications";

const sources = ["LinkedIn", "Referral", "Portal", "Email"];

const initialForm = {
  company: "",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  source: "LinkedIn",
  status: "Wishlist"
};

export function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(initialForm);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.company.trim() || !form.title.trim() || !form.date) {
      return;
    }

    onAdd({
      company: form.company.trim(),
      title: form.title.trim(),
      date: form.date,
      source: form.source,
      status: form.status
    });

    setForm(initialForm);
  }

  return (
    <section className="surface rounded-lg p-5">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Add Application</h2>
        <p className="mt-1 text-sm text-ink/62">
          Fill only the job tracking details needed for the dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 lg:grid-cols-[1fr_1fr_150px_140px_150px_auto] lg:items-end">
        <label className="text-sm font-semibold">
          Company name
          <input
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Company"
            className="focus-ring mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean"
          />
        </label>

        <label className="text-sm font-semibold">
          Job title
          <input
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="Role"
            className="focus-ring mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean"
          />
        </label>

        <label className="text-sm font-semibold">
          Date
          <input
            type="date"
            value={form.date}
            onChange={(event) => updateField("date", event.target.value)}
            className="focus-ring mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean"
          />
        </label>

        <label className="text-sm font-semibold">
          Source
          <select
            value={form.source}
            onChange={(event) => updateField("source", event.target.value)}
            className="focus-ring mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean"
          >
            {sources.map((source) => (
              <option key={source}>{source}</option>
            ))}
          </select>
        </label>

        <label className="text-sm font-semibold">
          Status
          <select
            value={form.status}
            onChange={(event) => updateField("status", event.target.value)}
            className="focus-ring mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean"
          >
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-ink/88"
        >
          <PlusCircle size={18} />
          Add
        </button>
      </form>
    </section>
  );
}
