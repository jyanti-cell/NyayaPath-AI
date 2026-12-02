
import { createRequire } from "node:module";
import { GoogleGenAI } from "@google/genai";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

function parseAIResponse(text) {
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}

export async function analyzeDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "Please upload a PDF or image."
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        status: "error",
        message: "Gemini API key is missing."
      });
    }

    const file = req.file;

    const prompt = `
You are NyayaPath AI, an Indian legal information assistant.

Analyze the uploaded document using Indian legal context.

Rules:
1. Explain the document in simple language.
2. Do not invent laws, sections, dates or facts.
3. Identify possible legal issues.
4. Mention relevant Indian laws only when supported.
5. Give practical next steps.
6. Mention missing information.
7. Do not claim to be a lawyer.
8. Return ONLY valid JSON.

Return this exact structure:

{
  "documentType": "Document type",
  "summary": "Simple explanation of document",
  "legalIssues": ["Issue 1", "Issue 2"],
  "relevantLaws": ["Relevant law or section"],
  "actionSteps": ["Step 1", "Step 2"],
  "missingInformation": ["Missing information"],
  "disclaimer": "This is preliminary legal information, not professional legal advice."
}
`;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const parts = [{ text: prompt }];

    // PDF PROCESSING
    if (file.mimetype === "application/pdf") {
      const pdfData = await pdf(file.buffer);

      if (!pdfData.text?.trim()) {
        return res.status(400).json({
          status: "error",
          message: "Could not extract readable text from this PDF."
        });
      }

      parts.push({
        text: `PDF document text:\n${pdfData.text.slice(0, 50000)}`
      });
    }

    // IMAGE PROCESSING
    else {
      parts.push({
        inlineData: {
          mimeType: file.mimetype,
          data: file.buffer.toString("base64")
        }
      });
    }

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",

      contents: [
        {
          role: "user",
          parts
        }
      ],

      config: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    });

    if (!response.text) {
      throw new Error("AI returned an empty response.");
    }

    const analysis = parseAIResponse(response.text);

    return res.json({
      status: "success",
      message: "Document analyzed successfully.",

      filename: file.originalname,

      documentType: analysis.documentType,
      summary: analysis.summary,
      keyPoints: analysis.legalIssues || [],
      articles: analysis.relevantLaws || [],
      actionSteps: analysis.actionSteps || [],
      missingInformation: analysis.missingInformation || [],
      disclaimer: analysis.disclaimer || "",

      analysis
    });

  } catch (error) {
    console.error("Document analysis error:", error);

    return res.status(500).json({
      status: "error",
      message: error.message || "Document analysis failed."
    });
  }
}
