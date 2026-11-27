import type { Request, Response, NextFunction } from "express";
import { createEventSchema } from "./event.validation.js";
import { createEventService } from "./event.service.js";

export const createEventController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validatedData = createEventSchema.parse(req.body);

    const organizerId = req.user!.id;

    const newEvent = await createEventService(validatedData, organizerId);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: newEvent,
    });
  } catch (error) {
    next(error);
  }
};
