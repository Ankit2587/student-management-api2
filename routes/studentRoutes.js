const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

// Get All Students
router.get("/", studentController.getAllStudents);

// Search Student By Name
router.get("/search", studentController.searchStudent);

// Get Students By Course
router.get("/course/:course", studentController.getStudentsByCourse);

// Get Student By ID
router.get("/:id", studentController.getStudentById);

// Add Student
router.post("/", studentController.addStudent);

// Update Student
router.put("/:id", studentController.updateStudent);

// Delete Student
router.delete("/:id", studentController.deleteStudent);

module.exports = router;