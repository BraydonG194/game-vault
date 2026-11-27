const express = require('express');
const rateLimit = require('express-rate-limit');
const { body } = require('express-validator');
const auth = require('../controllers/authController');

const router = express.Router();

// Security: limit login attempts to slow down password guessing
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

router.post('/register',
  body('username').trim().isLength({ min: 3, max: 50 }).escape(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  auth.register);

router.post('/login', loginLimiter,
  body('username').trim().notEmpty(),
  body('password').notEmpty(),
  auth.login);

router.post('/logout', auth.logout);
router.get('/me', auth.me);

module.exports = router;
