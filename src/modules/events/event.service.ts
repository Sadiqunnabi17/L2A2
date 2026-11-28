import {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
} from "./event.repository.js";
import type { CreateEventInput, UpdateEventInput } from "./event.validation.js";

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

export const updateEventService = async (
  eventData: UpdateEventInput,
  id: number,
  organizerId: number,
) => {
  const updatedEvent = await updateEvent({
    ...eventData,
    id,
    organizer_id: organizerId,
  });

  return updatedEvent;
};

export const deleteEventService = async (id: number, organizerId: number) => {
  const deletedEvent = await deleteEvent(id, organizerId);

  return deletedEvent;
};
