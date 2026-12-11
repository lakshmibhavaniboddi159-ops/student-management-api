const db = require("../config/db");

// Create student
const createStudent = async (req, res) => {
  try {
    const { name, roll_no, email, course } = req.body;
    if (!name || !roll_no || !email || !course) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const [result] = await db.query(
      "INSERT INTO students (name, roll_no, email, course) VALUES (?, ?, ?, ?)",
      [name, roll_no, email, course]
    );

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: { id: result.insertId, name, roll_no, email, course },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students");
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get student by ID
const getStudentById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update student
const updateStudent = async (req, res) => {
  try {
    const { name, roll_no, email, course } = req.body;
    const [result] = await db.query(
      "UPDATE students SET name = ?, roll_no = ?, email = ?, course = ? WHERE id = ?",
      [name, roll_no, email, course, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({ success: true, message: "Student updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM students WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};