const express = require('express');
const { check } = require('express-validator');
const {
  userSignup,
  userLogin,
  adminLogin,
  getCurrentUser,
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// User Signup
router.post(
  '/signup',
  [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  userSignup
);

// User Login
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  userLogin
);

// Admin Login
router.post(
  '/admin-login',
  [
    check('username', 'Username is required').notEmpty(),
    check('password', 'Password is required').notEmpty(),
  ],
  adminLogin
);

// Get current user
router.get('/me', authMiddleware, getCurrentUser);

module.exports = router;
