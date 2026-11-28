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
      users.name AS organizer_name,
      users.email AS organizer_email
     FROM events
     INNER JOIN users
      ON events.organizer_id = users.id
     WHERE events.id = $1`,
    [id],
  );

  return result.rows[0];
};
