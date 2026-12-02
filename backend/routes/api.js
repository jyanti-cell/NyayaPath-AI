import express from "express";

import {
  classifyIssue,
  generateComplaintDraft
} from "../controllers/legalController.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend connected successfully"
  });
});

router.post("/classify", classifyIssue);
router.post("/draft", generateComplaintDraft);

export default router;