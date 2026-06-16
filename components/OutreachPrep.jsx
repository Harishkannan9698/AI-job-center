"use client";

import { Check, Clipboard, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";

export function OutreachPrep({ analysis, jobDescription }) {
  const [tone, setTone] = useState("Formal");
  const [platform, setPlatform] = useState("LinkedIn");
  const [copied, setCopied] = useState(false);
  const [generated, setGenerated] = useState(false);

  const message = useMemo(() => {
    const base = analysis?.recruiterMessage ||
      "Hi, I saw this opening and would love to connect. My recent projects map closely to the role, especially around analysis, communication, and building practical tools.";

    if (platform === "Email") {
      return `Subject: Interest in the open role\n\n${base}\n\nWould you be open to a brief conversation this week?`;
    }

    if (tone === "Casual") {
      return `${base} If the team is still reviewing candidates, I would be happy to send over a quick summary of my fit.`;
    }

    if (tone === "Enthusiastic") {
      return `${base} I am especially excited by the chance to contribute early, learn quickly, and bring strong execution energy to the team.`;
    }

    return `${base} Thank you for your time, and I would be grateful for the opportunity to discuss the role.`;
  }, [analysis, platform, tone]);

  async function copyMessage() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  const questions = analysis?.interviewQuestions || [
    {
      question: "Walk me through a project that is relevant to this role.",
      hints: ["Use situation, action, result", "Mention a measurable result", "Connect it to the role"]
    },
    {
      question: "How do you handle feedback or changing priorities?",
      hints: ["Show flexibility", "Explain how you communicate", "Name the final outcome"]
    },
    {
      question: "Why are you interested in this role?",
      hints: ["Mention the company", "Reference the job description", "Tie it to your growth goals"]
    }
  ];

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Recruiter Cold Message</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            Tone
            <select value={tone} onChange={(event) => setTone(event.target.value)} className="mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2 outline-none focus:border-ocean">
              <option>Formal</option>
              <option>Casual</option>
              <option>Enthusiastic</option>
            </select>
          </label>
          <label className="text-sm font-semibold">
            Platform
            <select value={platform} onChange={(event) => setPlatform(event.target.value)} className="mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2 outline-none focus:border-ocean">
              <option>LinkedIn</option>
              <option>Email</option>
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={() => setGenerated(true)}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-ocean px-4 py-2.5 text-sm font-semibold text-white hover:bg-ocean/90"
        >
          <Wand2 size={18} />
          Generate draft
        </button>
        <div className="mt-4 min-h-44 rounded-lg bg-paper p-4 text-sm leading-6 text-ink/78">
          {generated ? message : "Generate a draft after parsing or pasting a job description."}
        </div>
        <button
          type="button"
          onClick={copyMessage}
          disabled={!generated}
          className="mt-3 inline-flex items-center gap-2 rounded-md border border-ink/12 px-4 py-2 text-sm font-semibold hover:bg-paper disabled:cursor-not-allowed disabled:opacity-60"
        >
          {copied ? <Check size={18} /> : <Clipboard size={18} />}
          {copied ? "Copied" : "Copy to Clipboard"}
        </button>
      </div>

      <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">AI Interview Prep Sheet</h2>
        <p className="mt-1 text-sm text-ink/62">
          {jobDescription ? "Questions tuned to the current job description." : "Default starter questions until you parse a role."}
        </p>
        <div className="mt-4 grid gap-3">
          {questions.map((item, index) => (
            <article key={item.question} className="rounded-lg border border-ink/10 bg-paper p-4">
              <p className="text-sm font-semibold">Q{index + 1}. {item.question}</p>
              <ul className="mt-3 grid gap-2">
                {item.hints.map((hint) => (
                  <li key={hint} className="rounded-md bg-white px-3 py-2 text-sm text-ink/70">
                    {hint}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
