import { Router } from "express";
import {
  createEventController,
  getAllEventsController,
  getSingleEventController,
  updateEventController,
  deleteEventController,
} from "./event.controller.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { allowRoles } from "../../middleware/role.middleware.js";

const router = Router();

router.get("/", getAllEventsController);
router.get("/:id", getSingleEventController);

router.post(
  "/",
  authMiddleware,
  allowRoles("organizer"),
  createEventController,
);

router.patch(
  "/:id",
  authMiddleware,
  allowRoles("organizer"),
  updateEventController,
);

router.delete(
  "/:id",
  authMiddleware,
  allowRoles("organizer"),
  deleteEventController,
);

export default router;
