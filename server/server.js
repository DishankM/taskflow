import express from "express";
import cors from "cors";
import { config } from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import connectDB from "./config/db.js";

// Load env vars
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
config({ path: path.join(__dirname, ".env") });

const app = express();

// Connect to database
connectDB();

// Body parser
app.use(express.json());

// Enable CORS - support both legacy and new env variable names
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(
  cors({
    origin: frontendUrl,
    credentials: true,
  }),
);

// Routes
app.use("/api/auth", (await import("./routes/auth.js")).default);
app.use("/api/projects", (await import("./routes/projects.js")).default);
app.use("/api/tasks", (await import("./routes/tasks.js")).default);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "TaskFlow API is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  const nodeEnv = process.env.NODE_ENV || "development";
  res.status(500).json({
    success: false,
    message: "Server Error",
    error: nodeEnv === "development" ? err.message : undefined,
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  const nodeEnv = process.env.NODE_ENV || "development";
  console.log(`Server running in ${nodeEnv} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.error(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});
