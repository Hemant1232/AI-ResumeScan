import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const ai = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// =========================================
// Generic AI Response
// =========================================

export const getOpenAIResponse = async (prompt) => {
  try {
    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant. Reply clearly and concisely.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content?.trim() || "";
  } catch (error) {
    console.error("AI Error:", error);
    throw new Error("Failed to get AI response");
  }
};

// =========================================
// Resume Review
// =========================================

export const getAIReview = async (resumeText) => {
  try {
    const trimmedResume = resumeText.slice(0, 12000);

    const prompt = `
You are an expert ATS Resume Reviewer.

Analyze the resume and return ONLY valid JSON.

RULES:
- Return ONLY JSON
- No markdown
- No explanations
- No code blocks
- Scores must be between 0 and 10

JSON FORMAT:

{
  "resumeType": "Tech",
  "score": {
    "skills": 0,
    "projects": 0,
    "experience": 0,
    "communication": 0,
    "formatting": 0,
    "overall": 0
  },
  "summary": "",
  "pros": [],
  "cons": [],
  "suggestions": [],
  "formattingTips": [],
  "keywordsToAdd": [],
  "wordsToRemove": []
}

Resume:
${trimmedResume}
`;

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            "You are a professional ATS resume reviewer. Return valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      response_format: {
        type: "json_object",
      },
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Empty AI response");
    }

    const parsed = JSON.parse(content);

    return {
      resumeType: parsed.resumeType || "Unknown",
      score: {
        skills: Math.min(10, Number(parsed?.score?.skills || 0)),
        projects: Math.min(10, Number(parsed?.score?.projects || 0)),
        experience: Math.min(10, Number(parsed?.score?.experience || 0)),
        communication: Math.min(10, Number(parsed?.score?.communication || 0)),
        formatting: Math.min(10, Number(parsed?.score?.formatting || 0)),
        overall: Math.min(10, Number(parsed?.score?.overall || 0)),
      },
      summary: parsed.summary || "",
      pros: parsed.pros || [],
      cons: parsed.cons || [],
      suggestions: parsed.suggestions || [],
      formattingTips: parsed.formattingTips || [],
      keywordsToAdd: parsed.keywordsToAdd || [],
      wordsToRemove: parsed.wordsToRemove || [],
    };
  } catch (error) {
    console.error("AI Review Error:", error);

    return {
      resumeType: "Unknown",
      score: {
        skills: 0,
        projects: 0,
        experience: 0,
        communication: 0,
        formatting: 0,
        overall: 0,
      },
      summary: "AI review failed.",
      pros: [],
      cons: [],
      suggestions: [],
      formattingTips: [],
      keywordsToAdd: [],
      wordsToRemove: [],
    };
  }
};