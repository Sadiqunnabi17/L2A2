import {
  createEvent,
  getAllEvents,
  getSingleEvent,
} from "./event.repository.js";
import type { CreateEventInput } from "./event.validation.js";

export const createEventService = async (
  eventData: CreateEventInput,
  organizerId: number,
) => {
  const newEvent = await createEvent({
    ...eventData,
    organizer_id: organizerId,
  });

  return newEvent;
};

export const getAllEventsService = async (search?: string) => {
  return await getAllEvents(search);
};

export const getSingleEventService = async (id: number) => {
  const event = await getSingleEvent(id);
  return event;
};
