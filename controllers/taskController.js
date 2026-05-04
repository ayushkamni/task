const Task = require('../models/Task');

// Get tasks based on role
const getTasks = async (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'Admin') {
            // Admin sees all tasks
            tasks = await Task.find({}).populate('assignedTo', 'name email').populate('createdBy', 'name email').sort({ dueDate: 1 });
        } else {
            // User sees only their assigned tasks
            tasks = await Task.find({ assignedTo: req.user._id }).populate('assignedTo', 'name email').populate('createdBy', 'name email').sort({ dueDate: 1 });
        }
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Create a new task (Admin only)
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, assignedTo } = req.body;

        if (!title || !dueDate || !assignedTo) {
            return res.status(400).json({ message: 'Please provide title, due date, and assign to a user' });
        }

        const task = new Task({
            title,
            description,
            dueDate,
            assignedTo,
            createdBy: req.user._id
        });

        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update task status (Assigned User or Admin)
const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user is admin or the assigned user
        if (req.user.role !== 'Admin' && task.assignedTo.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this task' });
        }

        if (status) {
            task.status = status;
        }

        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Delete a task (Admin only)
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.deleteOne();
        res.json({ message: 'Task removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTaskStatus,
    deleteTask
};
