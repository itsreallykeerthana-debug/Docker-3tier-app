
const db = require('./db');
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System Backend is Running!");
});

// Health check route
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend is healthy"
    });
});

// Get all students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch students"
            });
        }

        res.json(results);
    });
});

// Add a new student
app.post("/students", (req, res) => {
    const { name, course } = req.body;

    db.query(
        "INSERT INTO students (name, course) VALUES (?, ?)",
        [name, course],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to add student"
                });
            }

            res.status(201).json({
                message: "Student added successfully",
                student: {
                    id: result.insertId,
                    name,
                    course
                }
            });
        }
    );
});

// Update student details
app.put("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const { name, course } = req.body;

    db.query(
        "UPDATE students SET name = ?, course = ? WHERE id = ?",
        [name, course, studentId],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to update student"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student updated successfully"
            });
        }
    );
});

// Delete a student
app.delete("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    db.query(
        "DELETE FROM students WHERE id = ?",
        [studentId],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to delete student"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student deleted successfully"
            });
        }
    );
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
