import { NextResponse } from "next/server";
import OpenAI from "openai";

const systemPrompt = `You are an AI career coach for students and recent graduates.
Return only valid JSON. Do not include markdown, comments, or extra prose.
The JSON must match this shape exactly:
{
  "extractedSkills": {
    "hard": ["skill"],
    "soft": ["skill"]
  },
  "resumeScore": 0,
  "resumeSuggestions": ["specific resume improvement"],
  "recruiterMessage": "short personalized recruiter message",
  "interviewQuestions": [
    {
      "question": "likely interview question",
      "hints": ["talking point"]
    }
  ]
}
Rules:
- resumeScore must be an integer from 0 to 100.
- Include 4 to 8 hard skills and 3 to 6 soft skills.
- Include 4 to 6 resumeSuggestions.
- Include exactly 3 interviewQuestions, each with 3 concise hints.
- Tailor every field to the submitted job description.`;

export async function POST(request) {
  try {
    const { jobDescription } = await request.json();

    if (!jobDescription || typeof jobDescription !== "string") {
      return NextResponse.json({ error: "jobDescription is required." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        ...buildDemoAnalysis(jobDescription),
        source: "demo"
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `Analyze this job description for a student or graduate applicant:\n\n${jobDescription}`
        }
      ]
    });

    const content = completion.choices[0]?.message?.content;
    const parsed = JSON.parse(content);

    return NextResponse.json({ ...parsed, source: "openai" });
  } catch (error) {
    return NextResponse.json(
      { error: "AI analysis failed.", details: error.message },
      { status: 500 }
    );
  }
}

function buildDemoAnalysis(jobDescription) {
  const text = jobDescription.toLowerCase();
  const hardSkillPool = ["React", "Next.js", "JavaScript", "SQL", "Python", "APIs", "Dashboards", "Excel", "Tailwind CSS"];
  const hard = hardSkillPool.filter((skill) => text.includes(skill.toLowerCase()));
  const selectedHard = hard.length >= 4 ? hard : ["React", "Next.js", "SQL", "Dashboards"];

  return {
    extractedSkills: {
      hard: selectedHard.slice(0, 8),
      soft: ["Communication", "Ownership", "Problem solving", "Collaboration"]
    },
    resumeScore: jobDescription.length > 500 ? 84 : 72,
    resumeSuggestions: [
      "Add the strongest matching project in the top half of your resume.",
      "Use exact keywords from the job description in your summary and skills section.",
      "Add one bullet with a measurable outcome, such as time saved or users supported.",
      "Show collaboration with product, design, business, or engineering teams.",
      "Mention tools and workflows from the role description where you have experience."
    ],
    recruiterMessage:
      "Hi, I noticed your team is hiring for this role. I am a student or recent graduate with project experience that maps to the responsibilities listed, and I would be grateful for the chance to share my fit.",
    interviewQuestions: [
      {
        question: "Tell me about a project that is most relevant to this role.",
        hints: ["Start with the problem", "Explain your exact contribution", "End with a measurable result"]
      },
      {
        question: "How do you learn a new tool or process quickly?",
        hints: ["Name your learning method", "Show how you ask for feedback", "Connect it to the role requirements"]
      },
      {
        question: "Why are you interested in this company and position?",
        hints: ["Reference the job description", "Connect it to your goals", "Show what you can contribute early"]
      }
    ]
  };
}
