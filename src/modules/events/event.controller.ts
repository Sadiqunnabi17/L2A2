import type { Request, Response, NextFunction } from "express";
import { createEventSchema, updateEventSchema } from "./event.validation.js";
import {
  createEventService,
  getAllEventsService,
  getSingleEventService,
  updateEventService,
  deleteEventService,
} from "./event.service.js";
import { AppError } from "../../utils/AppError.js";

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

export const getAllEventsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search : undefined;

    const events = await getAllEventsService(search);

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

export const getSingleEventController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return next(new AppError("Invalid event ID", 400));
    }

    const event = await getSingleEventService(id);

    if (!event) {
      return next(new AppError("Event not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEventController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return next(new AppError("Invalid event ID", 400));
    }

    const validatedData = updateEventSchema.parse(req.body);

    const organizerId = req.user!.id;

    const updatedEvent = await updateEventService(
      validatedData,
      id,
      organizerId,
    );

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: updatedEvent,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEventController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return next(new AppError("Invalid event ID", 400));
    }

    const organizerId = req.user!.id;

    const deletedEvent = await deleteEventService(id, organizerId);

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: deletedEvent,
    });
  } catch (error) {
    next(error);
  }
};
