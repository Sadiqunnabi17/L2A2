import express from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./modules/auth/auth.route.js";

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());
app.use("/api/v1/auth", authRouter);

// Error handling middleware
app.use(errorHandler);

// Temporary health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventHive API is running",
  });
});

app.use(errorHandler);

export default app;
