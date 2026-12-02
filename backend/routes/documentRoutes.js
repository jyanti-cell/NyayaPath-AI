import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { analyzeDocument } from "../controllers/documentController.js";

const router = express.Router();

router.post(
  "/analyze",
  authMiddleware,
  upload.single("document"),
  analyzeDocument
);

export default router;