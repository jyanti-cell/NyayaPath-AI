
import { GoogleGenAI } from "@google/genai";

let aiClient;

function getAIClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in backend .env");
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });
  }

  return aiClient;
}

const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function parseGeminiJSON(text) {
  if (!text || !String(text).trim()) {
    throw new Error("Gemini returned an empty response");
  }

  const cleaned = String(text)
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "");

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error("Gemini returned invalid JSON");
  }
}

async function generateWithModel(ai, model, prompt) {
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: "application/json"
    }
  });

  return parseGeminiJSON(response.text);
}

export async function askGemini(prompt) {
  const ai = getAIClient();

  const primaryModel =
    process.env.GEMINI_MODEL || "gemini-3.8-flash";

  const fallbackModel =
    process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite";

  try {
    return await generateWithModel(ai, primaryModel, prompt);
  } catch (primaryError) {
    console.error("Primary Gemini error:", primaryError.message);

    const status = Number(
      primaryError.status || primaryError.code
    );

    const shouldRetry =
      [429, 500, 503].includes(status) ||
      primaryError.message?.includes("invalid JSON");

    if (!shouldRetry || primaryModel === fallbackModel) {
      throw primaryError;
    }

    console.log(`Trying fallback model: ${fallbackModel}`);

    await wait(1000);

    try {
      return await generateWithModel(
        ai,
        fallbackModel,
        prompt
      );
    } catch (fallbackError) {
      console.error("Fallback Gemini error:", fallbackError.message);
      throw fallbackError;
    }
  }
}
