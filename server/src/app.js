import cors from "cors";
import express from "express";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { taskRoutes } from "./routes/taskRoutes.js";

export const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Task Manager API is healthy" });
});

app.use("/api/tasks", taskRoutes);
app.use(notFound);
app.use(errorHandler);
