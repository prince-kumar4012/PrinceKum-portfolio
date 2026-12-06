const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { login, getMe, changePassword } = require('../controllers/authController');

const router = express.Router();

router.post('/login', authLimiter, login);
router.get('/me', requireAdmin, getMe);
router.put('/password', requireAdmin, changePassword);

module.exports = router;
