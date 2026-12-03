import express from "express";

import {
  getComplaints,
  createComplaint,
  updateComplaint,
  deleteComplaint
} from "../controllers/complaintController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getComplaints);
router.post("/", authMiddleware, createComplaint);
router.put("/:id", authMiddleware, updateComplaint);
router.delete("/:id", authMiddleware, deleteComplaint);

export default router;