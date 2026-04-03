require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const port = Number(process.env.PORT) || 5050;
const appName = process.env.APP_NAME || "DevOps Mini Project";

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 5432,
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL error:", error);
});

app.get("/about", (_req, res) => {
  res.json({
    name: "Truong Thi Kim Ngan",
    studentId: "2251220164",
    class: "22CT4",
  });
});

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok" });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(500).json({ status: "error", error: "Database unavailable" });
  }
});

app.get("/users", async (_req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch users:", error);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/users", async (req, res) => {
  const name = req.body?.name?.trim();
  const email = req.body?.email?.trim();

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO users(name, email) VALUES($1, $2) RETURNING *",
      [name, email]
    );

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Failed to create user:", error);
    return res.status(500).json({ error: error.message || "Database error" });
  }
});

app.listen(port, async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");
  } catch (error) {
    console.error("DB Connection Error:", error.message);
  }

  console.log(`${appName} running on port ${port}`);
});
