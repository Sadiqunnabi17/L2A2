import "dotenv/config";
import pool from "../../src/config/db.js";

async function testDatabaseConnection(): Promise<void> {
  try {
    const result = await pool.query("SELECT NOW()");

    console.log("Database connected successfully!");
    console.log("PostgreSQL server time:", result.rows[0].now);
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    await pool.end();
  }
}

testDatabaseConnection();
