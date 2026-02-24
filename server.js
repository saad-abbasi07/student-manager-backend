// server.js
// Main backend file for Student Manager app

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Load .env variables

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// --- Root route ---
app.get("/", (req, res) => {
  res.send("Student Manager Backend is running ✅");
});

// --- MongoDB connection ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.error("MongoDB connection error:", err));

// --- Student routes ---
app.use("/api/students", require("./routes/studentRoutes"));

// --- Listen on PORT ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} ✅`);
});