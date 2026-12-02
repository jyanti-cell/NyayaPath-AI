
import {
  legalDatabase,
  generalLegalResources
} from "../data/legalDatabase.js";

import { askGemini } from "../services/geminiService.js";

const languageMessages = {
  en: {
    missing: "Please describe your legal issue.",
    identified: "Your issue has been analysed.",
    unknown: "I need more information to understand your legal issue.",
    disclaimer: "This is general legal information, not a substitute for advice from a qualified lawyer.",
    draftMissing: "Please provide your issue and the authority for the complaint.",
    draftTitle: "FORMAL COMPLAINT",
    name: "Name",
    authority: "To",
    subject: "Subject",
    issue: "Complaint details",
    action: "Request for action",
    closing: "I request you to examine this matter and take appropriate action under applicable law.",
    signature: "Name:\nContact:\nDate:\nPlace:"
  },
  hi: {
    missing: "कृपया अपनी कानूनी समस्या लिखें।",
    identified: "आपकी समस्या का विश्लेषण किया गया है।",
    unknown: "आपकी समस्या समझने के लिए कुछ और जानकारी चाहिए।",
    disclaimer: "यह सामान्य कानूनी जानकारी है, योग्य वकील की सलाह का विकल्प नहीं है।",
    draftMissing: "कृपया अपनी समस्या और शिकायत प्राप्त करने वाले अधिकारी या संस्था का नाम लिखें।",
    draftTitle: "औपचारिक शिकायत",
    name: "नाम",
    authority: "सेवा में",
    subject: "विषय",
    issue: "शिकायत का विवरण",
    action: "कार्रवाई का अनुरोध",
    closing: "कृपया इस मामले की जांच करके लागू कानून के अनुसार उचित कार्रवाई करें।",
    signature: "नाम:\nसंपर्क:\nदिनांक:\nस्थान:"
  },
  hinglish: {
    missing: "Please apni legal problem likhiye.",
    identified: "Aapki problem ka analysis kar liya gaya hai.",
    unknown: "Aapki problem samajhne ke liye kuch aur details chahiye.",
    disclaimer: "Ye general legal information hai, qualified lawyer ki advice ka replacement nahi hai.",
    draftMissing: "Please apni problem aur complaint authority ka naam likhiye.",
    draftTitle: "FORMAL COMPLAINT",
    name: "Name",
    authority: "To",
    subject: "Subject",
    issue: "Complaint details",
    action: "Action requested",
    closing: "Please is matter ki jaanch karke applicable law ke according appropriate action lein.",
    signature: "Name:\nContact:\nDate:\nPlace:"
  }
};

function getLanguage(language) {
  return languageMessages[language] ? language : "en";
}

function findCategory(categoryName) {
  if (!categoryName) return null;

  return legalDatabase.find(
    (item) =>
      item.category.toLowerCase() ===
      String(categoryName).trim().toLowerCase()
  ) || null;
}

function findMatchedIssues(category, issueNames = []) {
  if (!category || !Array.isArray(issueNames)) return [];

  return category.issueRules.filter((rule) =>
    issueNames.some(
      (name) =>
        String(name).trim().toLowerCase() ===
        rule.issue.toLowerCase()
    )
  );
}

export const classifyIssue = async (req, res) => {
  try {
    const {
      description,
      language = "en",
      state = ""
    } = req.body || {};

    const selectedLanguage = getLanguage(language);
    const messages = languageMessages[selectedLanguage];

    if (!description || !String(description).trim()) {
      return res.status(400).json({
        status: "error",
        message: messages.missing
      });
    }

    if (String(description).length > 5000) {
      return res.status(400).json({
        status: "error",
        message: "Please keep your description under 5000 characters."
      });
    }

    const knowledgeBase = legalDatabase.map((item) => ({
      category: item.category,
      legalFramework: item.legalFramework,
      issueRules: item.issueRules,
      actionSteps: item.actionSteps,
      complaintRoutes: item.complaintRoutes,
      requiredDetails: item.requiredDetails
    }));

    const prompt = `
You are the issue-understanding assistant for NyayaPath AI,
an Indian legal information platform.

USER'S ISSUE:
${String(description).trim()}

USER'S STATE:
${String(state || "Not provided")}

PREFERRED RESPONSE LANGUAGE:
${selectedLanguage}

AVAILABLE LEGAL KNOWLEDGE BASE:
${JSON.stringify(knowledgeBase)}

YOUR TASK:

1. Understand the user's actual problem, not just individual keywords.
2. Understand natural Hindi, English and Hinglish.
3. Identify the closest relevant category from the supplied knowledge base.
4. If no category fits, use exactly "Other / Needs Review".
5. Select only issue names that actually exist in that category's issueRules.
6. Do not invent Acts, sections, constitutional Articles, court judgments,
   government portals, phone numbers or legal procedures.
7. Do not claim a law applies just because a keyword matches.
8. If state, age, relationship, dates or other facts are needed,
   ask clear follow-up questions.
9. If the facts are insufficient, explain what is missing.
10. Distinguish between a possible legal issue and a confirmed legal conclusion.
11. Do not assume every dispute is a criminal offence.
12. Do not assume Fundamental Rights automatically apply to every private dispute.
13. If the knowledge base does not contain the required law,
    clearly say that the applicable provision needs verification.
14. Give a useful, understandable answer in the requested language.
15. Never ask the user to share passwords, OTPs or unnecessary sensitive information.

Return ONLY valid JSON in this exact structure:

{
  "category": "Exact category name or Other / Needs Review",
  "confidence": "Low, Medium or High",
  "summary": "Short description of what you understood",
  "answer": "Detailed but clear explanation for the user",
  "matchedIssueNames": ["Exact issue name from issueRules"],
  "followUpQuestions": ["Question 1"],
  "needsMoreInformation": true
}

Do not include Markdown fences or text outside JSON.
`;

    const aiResult = await askGemini(prompt);

    const category = findCategory(aiResult.category);
    const matchedIssues = findMatchedIssues(
      category,
      aiResult.matchedIssueNames
    );

    const classified = Boolean(category);

    return res.json({
      status: "success",
      classified,
      category: category?.category || "Other / Needs Review",
      originalCategory: category?.category || null,
      message: classified ? messages.identified : messages.unknown,

      summary: String(aiResult.summary || ""),
      answer: String(
        aiResult.answer ||
        "The issue needs further examination."
      ),

      confidence: ["Low", "Medium", "High"].includes(
        aiResult.confidence
      ) ? aiResult.confidence : "Low",

      needsMoreInformation:
        Boolean(aiResult.needsMoreInformation) ||
        !classified,

      followUpQuestions: Array.isArray(aiResult.followUpQuestions)
        ? aiResult.followUpQuestions.slice(0, 6)
        : [],

      legalFramework: category?.legalFramework || [],
      issueRules: category?.issueRules || [],
      matchedIssues,

      actionSteps: category?.actionSteps || [],
      complaintRoutes: category?.complaintRoutes || [],
      requiredDetails: category?.requiredDetails || [],

      generalLegalResources,
      disclaimer: messages.disclaimer
    });

  } catch (error) {
    console.error("AI classification error:", error);

    return res.status(500).json({
      status: "error",
      message: "AI service could not process your issue. Please try again.",
      details: process.env.NODE_ENV === "development"
        ? error.message
        : undefined
    });
  }
};

export const generateComplaintDraft = (req, res) => {
  try {
    const {
      name = "",
      issue = "",
      authority = "",
      language = "en"
    } = req.body || {};

    const selectedLanguage = getLanguage(language);
    const messages = languageMessages[selectedLanguage];

    if (!String(issue).trim() || !String(authority).trim()) {
      return res.status(400).json({
        status: "error",
        message: messages.draftMissing
      });
    }

    const cleanName = String(name).trim() || "Not provided";
    const cleanIssue = String(issue).trim();
    const cleanAuthority = String(authority).trim();

    const draft = `${messages.draftTitle}

${messages.authority}: ${cleanAuthority}

${messages.subject}: Request for examination and resolution of grievance

Respected Sir/Madam,

${messages.name}: ${cleanName}

${messages.issue}:

${cleanIssue}

${messages.action}:

${messages.closing}

${messages.signature}

Note: Review all facts and verify the applicable legal provisions before submitting this draft.

${messages.disclaimer}`;

    return res.json({
      status: "success",
      message: "Complaint draft generated successfully.",
      draft,
      complaintDraft: draft,
      disclaimer: messages.disclaimer
    });

  } catch (error) {
    console.error("Complaint draft error:", error);

    return res.status(500).json({
      status: "error",
      message: "Unable to generate complaint draft right now."
    });
  }
};
