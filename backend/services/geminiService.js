import { GoogleGenAI } from "@google/genai";

let aiClient;

function getAIClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is missing in backend environment variables."
    );
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });
  }

  return aiClient;
}

function parseGeminiJSON(value) {
  const raw = typeof value === "string" ? value.trim() : "";

  if (!raw) {
    throw new Error("Gemini returned an empty response.");
  }

  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");

    if (first >= 0 && last > first) {
      try {
        return JSON.parse(cleaned.slice(first, last + 1));
      } catch {
        // Invalid JSON
      }
    }

    throw new Error("Gemini returned invalid JSON.");
  }
}

function isRetryable(error) {
  const status = Number(error?.status || error?.code);

  return (
    [429, 500, 503].includes(status) ||
    /RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded|rate.?limit|invalid JSON/i.test(
      String(error?.message || "")
    )
  );
}

async function generateWithModel(ai, model, contents) {
  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      temperature: 0.2,
      responseMimeType: "application/json"
    }
  });

  return parseGeminiJSON(response.text);
}

export async function askGemini(contents) {
  const ai = getAIClient();

  const primaryModel =
    process.env.GEMINI_MODEL || "gemini-3.8-flash";

  const fallbackModel =
    process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite";

  try {
    return await generateWithModel(ai, primaryModel, contents);
  } catch (primaryError) {
    console.error("Primary Gemini error:", primaryError.message);

    if (
      !isRetryable(primaryError) ||
      primaryModel === fallbackModel
    ) {
      throw primaryError;
    }

    console.log(
      `Retrying with fallback Gemini model: ${fallbackModel}`
    );

    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      return await generateWithModel(ai, fallbackModel, contents);
    } catch (fallbackError) {
      console.error("Fallback Gemini error:", fallbackError.message);
      throw fallbackError;
    }
  }
}