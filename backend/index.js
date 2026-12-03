
import express from "express";
import { env } from "./config/env.js";
import chatsRoutes from "./routes/chatsRoutes.js";
import ingestionRoutes from "./routes/ingestionRoutes.js"
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js"
import dashboardRoutes from "./routes/dashboardRoutes.js";
import videoRoutes from "./routes/videoRoutes.js"
import cookieParser from "cookie-parser";
import cors from "cors";
import adminDashboardRoutes from "./routes/adminDashboardRoutes.js";

const app = express();
const PORT = env.port;



app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://tube-mind-ai-five.vercel.app",
    ],
    credentials: true,
  })
);

// Parse incoming JSON requests
app.use(express.json());
app.use(cookieParser());

// Basic health-check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "YouTube RAG Assistant backend is running",
    environment: env.nodeEnv,
  });
});

// Q&A routes
app.use("/api/chat", chatsRoutes);
app.use("/api/ingestion", ingestionRoutes);
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/videos", videoRoutes)
app.use("/api/admin/dashboard", adminDashboardRoutes);
// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// Central error handler

app.use((err, req, res, next) => {
  console.error("API error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

 const statusCode = err.statusCode || (
  res.statusCode === 200 ? 500 : res.statusCode
);

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? "An internal server error occurred."
        : err.message,
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


