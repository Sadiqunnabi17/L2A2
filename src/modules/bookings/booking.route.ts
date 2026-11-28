import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { createBookingController } from "./booking.controller.js";

const router = Router();

router.post("/", authMiddleware, createBookingController);

export default router;
