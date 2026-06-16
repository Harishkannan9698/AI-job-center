"use client";

import { BarChart3, BrainCircuit, Columns3, MessageSquareText } from "lucide-react";
import { useState } from "react";
import { AIInsights } from "@/components/AIInsights";
import { Analytics } from "@/components/Analytics";
import { ApplicationForm } from "@/components/ApplicationForm";
import { KanbanBoard } from "@/components/KanbanBoard";
import { MetricsBar } from "@/components/MetricsBar";
import { OutreachPrep } from "@/components/OutreachPrep";
import { useApplications } from "@/hooks/useApplications";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: Columns3 },
  { id: "insights", label: "AI Insights", icon: BrainCircuit },
  { id: "outreach", label: "Outreach & Prep", icon: MessageSquareText },
  { id: "analytics", label: "Analytics", icon: BarChart3 }
];

export function AppShell({ initialTab = "dashboard" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const { applications, metrics, addApplication, updateStatus, deleteApplication } = useApplications();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 rounded-lg border border-ink/10 bg-white/78 p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ocean">Flex</p>
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">AI Job Application Command Centre</h1>
        </div>
        <div className="rounded-lg bg-mint px-4 py-3 text-sm font-semibold text-ink">
          Track roles, move cards, and prepare faster.
        </div>
      </header>

      <nav className="flex gap-2 overflow-x-auto rounded-lg border border-ink/10 bg-white/76 p-2 scrollbar-thin">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 text-sm font-semibold transition ${
              activeTab === id ? "bg-ink text-white" : "text-ink/68 hover:bg-paper"
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      {activeTab === "dashboard" && (
        <div className="grid gap-5">
          <MetricsBar metrics={metrics} />
          <ApplicationForm onAdd={addApplication} />
          <KanbanBoard applications={applications} onStatusChange={updateStatus} onDelete={deleteApplication} />
        </div>
      )}

      {activeTab === "insights" && (
        <AIInsights
          analysis={analysis}
          setAnalysis={setAnalysis}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
        />
      )}

      {activeTab === "outreach" && <OutreachPrep analysis={analysis} jobDescription={jobDescription} />}

      {activeTab === "analytics" && <Analytics applications={applications} />}
    </main>
  );
}
