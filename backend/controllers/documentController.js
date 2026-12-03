import { askGemini } from "../services/geminiService.js";

function parseLanguage(language) {
  return ["en", "hi", "hinglish"].includes(language)
    ? language
    : "en";
}

export async function analyzeDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "Please upload a PDF or image."
      });
    }

    const file = req.file;
    const language = parseLanguage(req.body?.language);

    const prompt = `
You are NyayaPath AI, an Indian legal information assistant.
Analyze the attached document in the context of Indian law.
Respond in ${
      language === "hi"
        ? "simple Hindi"
        : language === "hinglish"
        ? "simple Hinglish"
        : "simple English"
    }.

Rules:
1. Explain only what can reasonably be read from the document.
2. Do not invent names, dates, amounts, laws, sections, court decisions or facts.
3. Separate facts visible in the document from possible legal implications.
4. Identify possible issues and practical next steps.
5. If text is unclear, say so. Do not guess.
6. Do not claim to be a lawyer or give a definitive legal opinion.
7. Return only valid JSON matching this structure:

{
  "documentType": "Document type",
  "summary": "Plain-language explanation",
  "legalIssues": ["Possible issue"],
  "relevantLaws": ["Law or provision only if clearly supported"],
  "actionSteps": ["Practical next step"],
  "missingInformation": ["Information that cannot be determined"],
  "disclaimer": "Preliminary legal information only; verify with an appropriate legal professional or official source."
}
`;

    const analysis = await askGemini([
      { text: prompt },
      {
        inlineData: {
          mimeType: file.mimetype,
          data: file.buffer.toString("base64")
        }
      }
    ]);

    return res.json({
      status: "success",
      message: "Document analyzed successfully.",
      filename: file.originalname,
      fileName: file.originalname,
      documentType: analysis.documentType || "Not identified",
      summary: analysis.summary || "",
      keyPoints: Array.isArray(analysis.legalIssues)
        ? analysis.legalIssues
        : [],
      articles: Array.isArray(analysis.relevantLaws)
        ? analysis.relevantLaws
        : [],
      actionSteps: Array.isArray(analysis.actionSteps)
        ? analysis.actionSteps
        : [],
      missingInformation: Array.isArray(analysis.missingInformation)
        ? analysis.missingInformation
        : [],
      disclaimer:
        analysis.disclaimer ||
        "This is preliminary legal information, not professional legal advice.",
      analysis
    });
  } catch (error) {
    console.error("Document analysis error:", error);

    return res.status(500).json({
      status: "error",
      message:
        "Document analysis failed. Check the file and Gemini service, then try again."
    });
  }
}