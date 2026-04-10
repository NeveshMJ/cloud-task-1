const express = require('express');
const { check } = require('express-validator');
const {
  getAllCourses,
  getCourseById,
  createCourse,
  deleteCourse,
  updateCourse,
  getCourseEnrollments,
} = require('../controllers/courseController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Get all courses
router.get('/', getAllCourses);

// Get single course
router.get('/:id', getCourseById);

// Create course (Admin only)
router.post(
  '/',
  authMiddleware,
  adminMiddleware,
  [
    check('name', 'Course name is required').notEmpty(),
    check('description', 'Description is required').notEmpty(),
  ],
  createCourse
);

// Update course (Admin only)
router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  [
    check('name', 'Course name is required').notEmpty(),
    check('description', 'Description is required').notEmpty(),
  ],
  updateCourse
);

// Delete course (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, deleteCourse);

// Get course enrollments (Admin only)
router.get('/:id/enrollments', authMiddleware, adminMiddleware, getCourseEnrollments);

module.exports = router;
