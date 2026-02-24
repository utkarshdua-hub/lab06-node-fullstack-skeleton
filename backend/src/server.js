const express = require("express");
require("dotenv").config();

const app = express();

// use centralized env port (fallback 3000)
const PORT = process.env.PORT || 3000;

// Routes
app.get("/", (req, res) => {
  res.send("Lab 06: Backend running and GitHub push successful");
});

app.get("/about", (req, res) => {
  res.send(
    "Name: UTKARSH  DUA | Enrollment:CS-23411603 | Section: 3CSE12"
  );
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});