
import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import apiRoutes from "./routes/api.js";
import authRoutes from "./routes/authRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";

const app = express();

// Allowed frontend origins
const normalizeOrigin = (value) =>
  String(value || "")
    .trim()
    .replace(/\/+$/, "")
    .toLowerCase();

const allowedOrigins = [
  "https://nyayapath-frontend.onrender.com",
  process.env.FRONTEND_URL
]
  .filter(Boolean)
  .flatMap((value) => value.split(","))
  .map(normalizeOrigin);

console.log("Allowed CORS origins:", allowedOrigins);

app.use(
  cors({
    origin(origin, callback) {
      console.log("CORS request origin:", origin);

      if (
        !origin ||
        allowedOrigins.includes(normalizeOrigin(origin))
      ) {
        return callback(null, true);
      }

      console.error("Blocked CORS origin:", origin);

      return callback(
        new Error("Origin not allowed by CORS.")
      );
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json({ limit: "2mb" }));

// Backend health check
app.get("/", (req, res) => {
  res.json({
    project: "NyayaPath AI",
    status: "success",
    message: "Backend is running."
  });
});

// API Routes
app.use("/api", apiRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/complaints", complaintRoutes);

// Global error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error);

  if (res.headersSent) {
    return next(error);
  }

  if (error.name === "MulterError") {
    return res.status(400).json({
      status: "error",
      message:
        error.code === "LIMIT_FILE_SIZE"
          ? "File size must be 10 MB or less."
          : error.message
    });
  }

  const status = error.message?.includes("CORS")
    ? 403
    : 400;

  return res.status(status).json({
    status: "error",
    message: error.message || "Something went wrong."
  });
});

// Server startup
const PORT = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.MONGODB_URI) {
    console.error(
      "MONGODB_URI is missing. Server startup cancelled."
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully.");

    app.listen(PORT, () => {
      console.log(`NyayaPath AI running on port ${PORT}`);
    });
  } catch (error) {
    console.error(
      "MongoDB connection failed:",
      error.message
    );
    process.exit(1);
  }
}

startServer();
