const express = require('express');
const {
  enrollCourse,
  getUserEnrollments,
  getAllEnrollments,
  unenrollCourse,
} = require('../controllers/enrollmentController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Enroll in a course (User only)
router.post('/', authMiddleware, enrollCourse);

// Get user enrollments
router.get('/user/my-enrollments', authMiddleware, getUserEnrollments);

// Get all enrollments (Admin only)
router.get('/', authMiddleware, adminMiddleware, getAllEnrollments);

// Unenroll from course
router.delete('/:courseId', authMiddleware, unenrollCourse);

module.exports = router;
