import { createEvent } from "./event.repository.js";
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
