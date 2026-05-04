const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTaskStatus, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.route('/')
    .get(protect, getTasks)
    .post(protect, authorize('Admin'), createTask);

router.route('/:id/status')
    .put(protect, updateTaskStatus);

router.route('/:id')
    .delete(protect, authorize('Admin'), deleteTask);

module.exports = router;
