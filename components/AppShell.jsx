"use client";

import { BarChart3, BrainCircuit, Columns3, MessageSquareText, Sparkles } from "lucide-react";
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
      <header className="surface flex flex-col gap-5 rounded-lg p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-ocean">
            <Sparkles size={17} />
            Flex
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-4xl">AI Job Application Command Centre</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/64">
            Track applications, analyze job descriptions, generate outreach, and prepare interviews from one workspace.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-ink p-2 text-center text-white shadow-sm">
          <div className="rounded-md bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">5</p>
            <p className="text-xs text-white/70">Stages</p>
          </div>
          <div className="rounded-md bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">AI</p>
            <p className="text-xs text-white/70">Coach</p>
          </div>
          <div className="rounded-md bg-white/10 px-3 py-2">
            <p className="text-lg font-bold">Live</p>
            <p className="text-xs text-white/70">Board</p>
          </div>
        </div>
      </header>

      <nav className="surface flex gap-2 overflow-x-auto rounded-lg p-2 scrollbar-thin">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 text-sm font-semibold transition ${
              activeTab === id ? "bg-ink text-white shadow-sm" : "text-ink/68 hover:bg-paper"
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
