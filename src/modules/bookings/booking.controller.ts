import type { Request, Response, NextFunction } from "express";
import { createBookingSchema } from "./booking.validation.js";
import { createBookingService } from "./booking.service.js";

export const createBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const validatedData = createBookingSchema.parse(req.body);

    const attendeeId = req.user!.id;

    const booking = await createBookingService(validatedData, attendeeId);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};
