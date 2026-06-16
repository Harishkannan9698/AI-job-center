const hardSkillPool = ["React", "Next.js", "SQL", "Excel", "Python", "APIs", "Dashboards"];
const softSkillPool = ["Stakeholder communication", "Ownership", "Problem solving", "Collaboration"];

export function simulateAiJobAnalysis(jobDescription) {
  const text = jobDescription.toLowerCase();
  const hardSkills = hardSkillPool.filter((skill) => text.includes(skill.toLowerCase()));
  const fallbackHardSkills = hardSkills.length ? hardSkills : ["React", "Data analysis", "Product thinking", "Documentation"];

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        extractedSkills: {
          hard: fallbackHardSkills,
          soft: softSkillPool
        },
        resumeScore: text.length > 500 ? 82 : 68,
        resumeSuggestions: [
          "Add a measurable project outcome that mirrors the role requirements.",
          "Use the exact title keywords from the job description in your summary.",
          "Move your strongest technical project into the top half of the resume.",
          "Include one bullet showing collaboration with product, design, or business teams."
        ],
        recruiterMessage:
          "Hi Taylor, I noticed your team is hiring for this role. I am a recent graduate with hands-on project experience in React, analytics, and product collaboration. I would love to share how my background maps to the team goals.",
        interviewQuestions: [
          {
            question: "Tell me about a project where you used data or user feedback to improve a product.",
            hints: ["Start with the problem", "Name the metric you improved", "Explain your decision tradeoffs"]
          },
          {
            question: "How would you prioritize features when timelines are tight?",
            hints: ["Mention user impact", "Discuss effort versus value", "Show communication with stakeholders"]
          },
          {
            question: "What makes you interested in this company and role?",
            hints: ["Connect the mission to your work", "Reference one role requirement", "End with what you want to learn"]
          }
        ]
      });
    }, 1100);
  });
}
