import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import {
  cancelBookingController,
  createBookingController,
  getMyBookingsController,
} from "./booking.controller.js";

const router = Router();

router.post("/", authMiddleware, createBookingController);
router.get("/", authMiddleware, getMyBookingsController);
router.patch("/:id/cancel", authMiddleware, cancelBookingController);

export default router;
