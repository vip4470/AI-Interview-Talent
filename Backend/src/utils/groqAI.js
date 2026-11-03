import Groq from "groq-sdk";
import { appError } from "./appError.js";

export const groqHamdlerAI = async ({ messages = [] }) => {
  if (!process.env.GROQ_API_KEY) {
    throw new appError(500, "AI service is not configured: GROQ_API_KEY is missing");
  }

  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const AI_Response = await groq.chat.completions.create({
      messages,
      model: "openai/gpt-oss-120b",
      reasoning_effort: "medium",
      response_format: { type: "json_object" },
    });

    return JSON.parse(AI_Response.choices[0]?.message?.content);
  } catch (error) {
    console.error("Groq API request failed:", error);
    throw new appError(502, "AI service failed to generate a response");
  }
};
