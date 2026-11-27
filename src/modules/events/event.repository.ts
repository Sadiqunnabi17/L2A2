import pool from "../../config/db.js";
import type { CreateEventInput } from "./event.validation.js";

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
