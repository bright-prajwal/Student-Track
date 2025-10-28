const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Register student
app.post("/register", (req, res) => {
  const { name, studentId, phone, subjects } = req.body;

  if (!name || !studentId || !phone || !subjects) {
    return res.status(400).send("Missing required fields");
  }

  const sql = `
    INSERT INTO students (name, studentId, phone, subjects)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, studentId, phone, subjects], (err, result) => {
    if (err) {
      console.error("Registration error:", err.response?.data || err.message);
      const msg = err.response?.data?.message || "Registration failed.";
      setMessage(msg);
    }
    res.status(201).send("Student registered successfully");
  });
});

app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Get student by ID
app.get("/students/:id", (req, res) => {
  db.query(
    "SELECT * FROM students WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result[0]);
    }
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));
