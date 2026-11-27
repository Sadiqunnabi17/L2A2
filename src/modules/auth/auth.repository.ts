import pool from "../../config/db.js";

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: "attendee" | "organizer";
}

export const createUser = async (userData: CreateUserData) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, name, email, role, created_at, updated_at`,
    [userData.name, userData.email, userData.password, userData.role],
  );
  return result.rows[0];
};

export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `SELECT id, name, email, password, role, created_at, updated_at FROM users WHERE email = $1`,
    [email],
  );
  return result.rows[0];
};
