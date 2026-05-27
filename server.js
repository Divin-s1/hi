const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(express.static("public"));

// DATABASE CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "attendance_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

// GET USERS
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    res.send(result);
  });
});

// ADD USER
app.post("/add", (req, res) => {
  const { name, photo } = req.body;

  db.query(
    "INSERT INTO users (name, photo, checkin, checkout, voice) VALUES (?, ?, '', '', '')",
    [name, photo],
    (err, result) => {
      res.send({ status: "added" });
    }
  );
});

// CHECK IN
app.post("/checkin", (req, res) => {
  const { id, time } = req.body;

  db.query(
    "UPDATE users SET checkin=? WHERE id=?",
    [time, id],
    () => res.send({ status: "ok" })
  );
});

// CHECK OUT
app.post("/checkout", (req, res) => {
  const { id, time } = req.body;

  db.query(
    "UPDATE users SET checkout=? WHERE id=?",
    [time, id],
    () => res.send({ status: "ok" })
  );
});

// DELETE USER
app.delete("/delete/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], () => {
    res.send({ status: "deleted" });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
}); 