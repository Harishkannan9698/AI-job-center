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
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const { jobDescription } = await request.json();

    if (!jobDescription || typeof jobDescription !== "string") {
      return NextResponse.json({ error: "jobDescription is required." }, { status: 400 });
    }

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

    return NextResponse.json(parsed);
  } catch (error) {
    return NextResponse.json(
      { error: "AI analysis failed.", details: error.message },
      { status: 500 }
    );
  }
}
