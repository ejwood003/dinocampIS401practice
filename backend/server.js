const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Pool } = require("pg");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, username, first_name, last_name, email, role FROM users ORDER BY id ASC",
    );

    // Shape the data to match what the frontend expects
    const campers = result.rows.map((row) => ({
      id: row.id,
      name: `${row.first_name} ${row.last_name}`,
      username: row.username,
      // The current UI expects an emoji field; since it isn't stored in the DB,
      // we provide a sensible default. You can later move this into the schema if needed.
      emoji: "🦕",
      email: row.email,
      role: row.role,
    }));

    res.json(campers);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.put("/api/users/:id/username", async (req, res) => {
  try {
    const { id } = req.params;
    const { username } = req.body;

    if (!username || typeof username !== "string" || username.trim().length === 0) {
      return res.status(400).json({ error: "Username is required and must be a non-empty string" });
    }

    const result = await pool.query(
      "UPDATE users SET username = $1 WHERE id = $2 RETURNING id, username, first_name, last_name, email, role",
      [username.trim(), id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const row = result.rows[0];
    const updatedCamper = {
      id: row.id,
      name: `${row.first_name} ${row.last_name}`,
      username: row.username,
      emoji: "🦕",
      email: row.email,
      role: row.role,
    };

    res.json(updatedCamper);
  } catch (error) {
    if (error.code === "23505") {
      // Unique constraint violation
      return res.status(409).json({ error: "Username already exists" });
    }
    console.error("Error updating username:", error);
    res.status(500).json({ error: "Failed to update username" });
  }
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
  console.log(`DinoCamp backend listening on http://localhost:${port}`);
});

