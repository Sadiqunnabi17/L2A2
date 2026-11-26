import "dotenv/config";
import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 5000;

async function startServer(): Promise<void> {
  try {
    // Verify the PostgreSQL connection
    await pool.query("SELECT 1");

    console.log("PostgreSQL connected successfully!");

    // Start Express only after the database is ready
    app.listen(PORT, () => {
      console.log(`EventHive server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to PostgreSQL:", error);
    process.exit(1);
  }
}

startServer();
