import express from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./modules/auth/auth.route.js";
import { authMiddleware } from "./middleware/auth.middleware.js";
import { allowRoles } from "./middleware/role.middleware.js";

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());
app.use("/api/v1/auth", authRouter);

// public health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventHive API is running",
  });
});

// Temporary protected test endpoint
app.get("/api/v1/protected-test", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication successful",
    user: req.user,
  });
});

// RBAC test routes
app.get(
  "/api/v1/attendee-test",
  authMiddleware,
  allowRoles("attendee"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Access granted to attendee",
      user: req.user,
    });
  },
);

app.get(
  "/api/v1/organizer-test",
  authMiddleware,
  allowRoles("organizer"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Access granted to organizer",
      user: req.user,
    });
  },
);

app.use(errorHandler);

export default app;
