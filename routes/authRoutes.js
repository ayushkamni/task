const express = require('express');
const router = express.Router();
const { signup, login, getUsers } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/login', login);

// Route to get users (needed for assigning tasks)
router.get('/users', protect, getUsers);

module.exports = router;
