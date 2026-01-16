import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

// middleware to read JSON body
app.use(express.json());

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server is working");
});

// ✅ GET ALL STUDENTS
app.get("/students", (req, res) => {
  console.log("GET /students hit");

  const data = fs.readFileSync("./db.json", "utf-8");
  const parsedData = JSON.parse(data);

  res.json(parsedData.students);
});

// ✅ POST ADD STUDENT (WITH DEBUG LOGS)
app.post("/students", (req, res) => {
  console.log("POST /students hit");
  console.log("Request Body:", req.body);

  const data = fs.readFileSync("./db.json", "utf-8");
  const parsedData = JSON.parse(data);

  parsedData.students.push(req.body);

  fs.writeFileSync("./db.json", JSON.stringify(parsedData, null, 2));

  res.json({
    message: "Student added successfully",
    student: req.body
  });
});

// ✅ START SERVER (ALWAYS LAST)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
