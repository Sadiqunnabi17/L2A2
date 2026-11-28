import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import {
  createBookingController,
  getMyBookingsController,
} from "./booking.controller.js";

const router = Router();

router.post("/", authMiddleware, createBookingController);
router.get("/", authMiddleware, getMyBookingsController);

export default router;
