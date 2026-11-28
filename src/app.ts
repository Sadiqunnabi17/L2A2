import express from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import authRouter from "./modules/auth/auth.route.js";
import eventRouter from "./modules/events/event.route.js";
import bookingRouter from "./modules/bookings/booking.route.js";

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

// public health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventHive API is running",
  });
});

app.use(errorHandler);

export default app;
