import { Router } from "express";
import { createEventController } from "./event.controller.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { allowRoles } from "../../middleware/role.middleware.js";

const router = Router();

router.post(
  "/",
  authMiddleware,
  allowRoles("organizer"),
  createEventController,
);

export default router;
