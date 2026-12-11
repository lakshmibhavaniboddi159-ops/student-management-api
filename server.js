const express = require("express");
require("dotenv").config();
const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static("public"));
app.use("/api/students", studentRoutes);

// Test DB connection on startup
(async () => {
  try {
    await db.query("SELECT 1");
    console.log("MySQL connected successfully");
  } catch (err) {
    console.error("MySQL connection failed:", err.message);
  }
})();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});