import type { CreateBookingInput } from "./booking.validation.js";
import { createBooking } from "./booking.repository.js";

export const createBookingService = async (
  bookingData: CreateBookingInput,
  attendeeId: number,
) => {
  return await createBooking(bookingData, attendeeId);
};
