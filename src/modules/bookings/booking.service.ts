import type { CreateBookingInput } from "./booking.validation.js";
import {
  cancelBooking,
  createBooking,
  getMyBookings,
} from "./booking.repository.js";

export const createBookingService = async (
  bookingData: CreateBookingInput,
  attendeeId: number,
) => {
  return await createBooking(bookingData, attendeeId);
};

export const getMyBookingsService = async (attendeeId: number) => {
  return await getMyBookings(attendeeId);
};

export const cancelBookingService = async (
  bookingId: number,
  attendeeId: number,
) => {
  return await cancelBooking(bookingId, attendeeId);
};
