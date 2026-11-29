import pool from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
import type { CreateBookingInput } from "./booking.validation.js";

export const createBooking = async (
  bookingData: CreateBookingInput,
  attendeeId: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const eventResult = await client.query(
      `SELECT *,
       date <= LOCALTIMESTAMP AS has_event_passed
       FROM events
       WHERE id = $1
       FOR UPDATE`,
      [bookingData.event_id],
    );

    const event = eventResult.rows[0];

    if (!event) {
      throw new AppError("Event not found", 404);
    }

    if (event.has_event_passed) {
      throw new AppError("Cannot book an event that has already passed", 400);
    }

    if (event.organizer_id === attendeeId) {
      throw new AppError("Organizers cannot book their own events", 403);
    }

    if (event.available_seats < bookingData.tickets_booked) {
      throw new AppError("Not enough available seats", 400);
    }

    const totalPrice = Number(event.price) * bookingData.tickets_booked;

    const bookingResult = await client.query(
      `INSERT INTO bookings (
        event_id,
        attendee_id,
        tickets_booked,
        total_price,
        status
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [
        bookingData.event_id,
        attendeeId,
        bookingData.tickets_booked,
        totalPrice,
        "confirmed",
      ],
    );

    const booking = bookingResult.rows[0];

    await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1
       WHERE id = $2`,
      [bookingData.tickets_booked, bookingData.event_id],
    );

    await client.query("COMMIT");

    return booking;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const getMyBookings = async (attendeeId: number) => {
  const result = await pool.query(
    `SELECT
     bookings.id,
     json_build_object(
      'id', events.id,
      'title', events.title,
      'date', events.date,
      'location', events.location
    ) AS event,
    bookings.tickets_booked,
    bookings.total_price,
    bookings.status,
    bookings.created_at
  FROM bookings
  INNER JOIN events
  ON bookings.event_id = events.id
  WHERE bookings.attendee_id = $1
  ORDER BY bookings.created_at DESC`,
    [attendeeId],
  );

  return result.rows;
};

export const cancelBooking = async (bookingId: number, attendeeId: number) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const bookingResult = await client.query(
      `SELECT * FROM bookings
       WHERE id = $1
       FOR UPDATE`,
      [bookingId],
    );

    const booking = bookingResult.rows[0];

    if (!booking) {
      throw new AppError("Booking not found", 404);
    }

    if (booking.attendee_id !== attendeeId) {
      throw new AppError("You are not authorized to cancel this booking", 403);
    }

    if (booking.status === "cancelled") {
      throw new AppError("Booking is already cancelled", 409);
    }

    const eventResult = await client.query(
      `SELECT date <= LOCALTIMESTAMP AS has_event_passed
   FROM events
   WHERE id = $1
   FOR UPDATE`,
      [booking.event_id],
    );

    if (eventResult.rows[0].has_event_passed) {
      throw new AppError(
        "Cannot cancel a booking after the event has passed",
        400,
      );
    }

    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1
       WHERE id = $2`,
      [booking.tickets_booked, booking.event_id],
    );

    const updatedBookingResult = await client.query(
      `UPDATE bookings
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      ["cancelled", bookingId],
    );

    const updatedBooking = updatedBookingResult.rows[0];
    await client.query("COMMIT");
    return updatedBooking;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
