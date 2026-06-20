"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { simulateAiJobAnalysis } from "@/lib/aiMock";

const sampleDescription =
  "We are hiring a graduate analyst with React, Next.js, SQL, dashboarding, stakeholder communication, and problem-solving skills. The role involves building internal tools, writing clear documentation, and collaborating with product teams.";

export function AIInsights({ analysis, setAnalysis, jobDescription, setJobDescription }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleParse() {
    setLoading(true);
    setStatus("Sending job description to the backend...");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription: jobDescription || sampleDescription })
      });

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const result = await response.json();
      setAnalysis(result);
      setStatus(result.source === "openai" ? "Backend connected to OpenAI." : "Backend demo mode is active. Add OPENAI_API_KEY for live AI.");
    } catch (error) {
      const result = await simulateAiJobAnalysis(jobDescription || sampleDescription);
      setAnalysis({ ...result, source: "frontend-demo" });
      setStatus("Frontend fallback shown because the backend request could not finish.");
    } finally {
      setLoading(false);
    }
  }

  const score = analysis?.resumeScore ?? 0;

  return (
    <section className="grid gap-5">
      <div className="rounded-lg border border-ink/10 bg-white/90 p-5 shadow-panel backdrop-blur">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">AI Insights</h2>
            <p className="mt-1 text-sm text-ink/62">Paste a job description and run it through the backend AI route.</p>
          </div>
          <button
            type="button"
            onClick={() => setJobDescription(sampleDescription)}
            className="rounded-md border border-ink/12 px-3 py-2 text-sm font-semibold hover:bg-paper"
          >
            Load sample
          </button>
        </div>
        <textarea
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          placeholder="Paste the job description here..."
          className="min-h-44 w-full resize-y rounded-lg border border-ink/12 bg-paper p-4 text-sm leading-6 outline-none focus:border-ocean"
        />
        <button
          type="button"
          onClick={handleParse}
          disabled={loading}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/88 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
          Parse with AI
        </button>
        {status && (
          <p className="mt-3 rounded-md bg-mint/70 px-3 py-2 text-sm font-semibold text-ink">
            {status}
          </p>
        )}
      </div>

      {analysis && (
        <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-lg border border-ink/10 bg-white/92 p-5 shadow-panel">
            <h3 className="font-semibold">Key Skills Extracted</h3>
            <SkillGroup title="Hard skills" skills={analysis.extractedSkills.hard} />
            <SkillGroup title="Soft skills" skills={analysis.extractedSkills.soft} />
          </div>

          <div className="rounded-lg border border-ink/10 bg-white/92 p-5 shadow-panel">
            <div className="grid gap-5 sm:grid-cols-[140px_1fr] sm:items-center">
              <div
                className="grid h-32 w-32 place-items-center rounded-full"
                style={{ background: `conic-gradient(#3d7ea6 ${score * 3.6}deg, #e7e0d4 0deg)` }}
              >
                <div className="grid h-24 w-24 place-items-center rounded-full bg-white">
                  <span className="text-3xl font-bold">{score}%</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Resume Match Score</h3>
                <ul className="mt-3 grid gap-2 text-sm text-ink/72">
                  {analysis.resumeSuggestions.map((suggestion) => (
                    <li key={suggestion} className="rounded-md bg-paper px-3 py-2">
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SkillGroup({ title, skills }) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/52">{title}</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="rounded-md bg-mint px-3 py-1.5 text-sm font-semibold text-ink">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
