const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    getDashboardStats
} = require('../controllers/taskController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/dashboard', protect, getDashboardStats);

router.route('/')
    .get(protect, getTasks)
    .post(protect, adminOnly, createTask);

router.route('/:id')
    .put(protect, updateTask)
    .delete(protect, adminOnly, deleteTask);

module.exports = router;
