import { GoogleGenAI, Type } from "@google/genai";
import { Habit } from "../types/types";

const API_KEY = process.env.API_KEY;

export const getHabitInsights = async (
  habits: Habit[],
): Promise<{ insight: string; motivation: string }> => {
  if (!API_KEY) {
    return {
      insight: "API Key not found.",
      motivation: "Keep pushing forward!",
    };
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const habitSummary = habits
    .map((h) => `${h.name} (${h.completedDays.length}/7 days)`)
    .join(", ");

  const prompt = `Act as a direct, neobrutalist style life coach. I have these habits this week: ${habitSummary}. Give me one brutal truth insight about my progress and one short motivational punchline. Keep it concise, raw, and bold.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insight: { type: Type.STRING },
            motivation: { type: Type.STRING },
          },
          required: ["insight", "motivation"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    return {
      insight: data.insight || "You are doing okay, but you could do better.",
      motivation: data.motivation || "GET AFTER IT.",
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      insight: "The AI is resting. Your discipline shouldn't.",
      motivation: "KEEP GRINDING.",
    };
  }
};
