const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "calmplay1"
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

/* 🔥 THIS IS VERY IMPORTANT */
app.post("/submitForm", (req, res) => {
  const { parent, phone, child, age, gender, info } = req.body;

  const sql = `
    INSERT INTO parents (parent, phone, child, age, gender, info)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [parent, phone, child, age, gender, info], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("Error");
    }
    res.send("Success");
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});