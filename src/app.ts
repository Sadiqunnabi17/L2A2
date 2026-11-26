import express from "express";

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

// Temporary health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventHive API is running",
  });
});

export default app;
