import pool from "../../config/db.js";
import type { CreateEventInput, UpdateEventInput } from "./event.validation.js";
import { AppError } from "../../utils/AppError.js";

interface UpdateEventData extends UpdateEventInput {
  id: number;
  organizer_id: number;
}
interface CreateEventData extends CreateEventInput {
  organizer_id: number;
}

export const createEvent = async (eventData: CreateEventData) => {
  const result = await pool.query(
    `INSERT INTO events (
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *`,
    [
      eventData.title,
      eventData.description,
      eventData.category,
      eventData.date,
      eventData.location,
      eventData.total_seats,
      eventData.price,
      eventData.organizer_id,
    ],
  );

  return result.rows[0];
};

export const getAllEvents = async (search?: string) => {
  const searchTerm = search?.trim();

  const result = await pool.query(
    `SELECT * FROM events
     WHERE (
       $1::text IS NULL
       OR title ILIKE $1
       OR description ILIKE $1
     )
     ORDER BY created_at DESC`,
    [searchTerm ? `%${searchTerm}%` : null],
  );

  return result.rows;
};

export const getSingleEvent = async (id: number) => {
  const result = await pool.query(
    `SELECT 
      events.*,
      json_build_object(
        'id', users.id,
        'name', users.name,
        'email', users.email
      ) AS organizer
     FROM events
     INNER JOIN users
      ON events.organizer_id = users.id
     WHERE events.id = $1`,
    [id],
  );

  return result.rows[0];
};

export const updateEvent = async (eventData: UpdateEventData) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      `SELECT * FROM events
      WHERE id = $1
      FOR UPDATE`,
      [eventData.id],
    );

    const event = eventResult.rows[0];

    if (!event) {
      throw new AppError("Event not found", 404);
    }

    if (event.organizer_id !== eventData.organizer_id) {
      throw new AppError("You are not authorized to update this event", 403);
    }

    const fields = [
      "title",
      "description",
      "category",
      "date",
      "location",
      "price",
    ] as const;

    const values: (string | number)[] = [];
    const setClauses: string[] = [];

    for (const field of fields) {
      const value = eventData[field];

      if (value !== undefined) {
        values.push(value);
        setClauses.push(`${field} = $${values.length}`);
      }
    }

    if (eventData.total_seats !== undefined) {
      const bookingResult = await client.query(
        `SELECT COALESCE(SUM(tickets_booked), 0) AS confirmed_tickets_sold
        FROM bookings
        WHERE event_id = $1
        AND status = 'confirmed'`,
        [eventData.id],
      );

      const confirmedTicketsSold = Number(
        bookingResult.rows[0].confirmed_tickets_sold,
      );

      if (eventData.total_seats < confirmedTicketsSold) {
        throw new AppError(
          `Total seats cannot be less than ${confirmedTicketsSold} confirmed tickets`,
          400,
        );
      }

      const newAvailableSeats = eventData.total_seats - confirmedTicketsSold;

      values.push(eventData.total_seats);
      setClauses.push(`total_seats = $${values.length}`);

      values.push(newAvailableSeats);
      setClauses.push(`available_seats = $${values.length}`);
    }

    values.push(eventData.id);

    const result = await client.query(
      `UPDATE events
      SET ${setClauses.join(", ")},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $${values.length}
      RETURNING *`,
      values,
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const deleteEvent = async (id: number, organizerId: number) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      `SELECT * FROM events
       WHERE id = $1
       FOR UPDATE`,
      [id],
    );

    const event = eventResult.rows[0];

    if (!event) {
      throw new AppError("Event not found", 404);
    }

    if (event.organizer_id !== organizerId) {
      throw new AppError("You are not authorized to delete this event", 403);
    }

    const bookingResult = await client.query(
      `SELECT COUNT(*) AS confirmed_bookings
       FROM bookings
       WHERE event_id = $1
       AND status = 'confirmed'`,
      [id],
    );

    const confirmedBookings = Number(bookingResult.rows[0].confirmed_bookings);

    if (confirmedBookings > 0) {
      throw new AppError("Cannot delete an event with confirmed bookings", 400);
    }

    await client.query(
      `DELETE FROM events
       WHERE id = $1`,
      [id],
    );

    await client.query("COMMIT");

    return event;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
