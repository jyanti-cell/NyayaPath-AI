import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import apiRoutes from "./routes/api.js";
import authRoutes from "./routes/authRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://nyayapath-frontend.onrender.com"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({
    project: "NyayaPath AI",
    message: "Backend is running successfully"
  });
});

app.use("/api", apiRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

// Handle upload and other server errors
app.use((error, req, res, next) => {
  console.error("Server error:", error);

  if (error.name === "MulterError") {
    return res.status(400).json({
      status: "error",
      message: error.code === "LIMIT_FILE_SIZE"
        ? "File size must be 10 MB or less."
        : error.message
    });
  }

  return res.status(400).json({
    status: "error",
    message: error.message || "Something went wrong."
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.log("Login and signup will not work until MongoDB connects.");
  }

  app.listen(PORT, () => {
    console.log(`NyayaPath AI running at http://localhost:${PORT}`);
  });
}

startServer();