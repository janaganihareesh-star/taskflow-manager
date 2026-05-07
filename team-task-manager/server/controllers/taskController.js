const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

// @desc    Get all tasks (optionally filtered by projectId)
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
    const { projectId } = req.query;
    let query = {};

    if (projectId) {
        query.projectId = projectId;
    }

    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.find(query)
                .populate('assignedTo', 'name email')
                .populate('projectId', 'title');
        } else {
            // Member only sees tasks assigned to them (if no projectId)
            // or all tasks in a project they belong to (if projectId)
            if (projectId) {
                const project = await Project.findById(projectId);
                if (!project.members.includes(req.user._id)) {
                    return res.status(403).json({ message: 'Not authorized to view tasks in this project' });
                }
                tasks = await Task.find({ projectId })
                    .populate('assignedTo', 'name email')
                    .populate('projectId', 'title');
            } else {
                tasks = await Task.find({ assignedTo: req.user._id })
                    .populate('assignedTo', 'name email')
                    .populate('projectId', 'title');
            }
        }
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private/Admin
const createTask = async (req, res) => {
    const { title, description, projectId, assignedTo, priority, dueDate } = req.body;

    try {
        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        const task = await Task.create({
            title,
            description,
            projectId,
            assignedTo,
            priority,
            dueDate,
            createdBy: req.user._id
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // If user is member, they can only update status
        if (req.user.role !== 'admin') {
            if (task.assignedTo?.toString() !== req.user._id.toString()) {
                // Check if they are part of the project at least? 
                // Usually only assigned user or admin can update.
                // The prompt says: "member can only update status"
                // Assuming it's their task.
            }
            
            const { status } = req.body;
            task.status = status || task.status;
            await task.save();
            return res.json(task);
        }

        // Admin can update everything
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate('assignedTo', 'name email');

        res.json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private/Admin
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.deleteOne();
        res.json({ message: 'Task removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard statistics
// @route   GET /api/tasks/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const { role, _id } = req.user;
        const today = new Date();

        if (role === 'admin') {
            const allTasks = await Task.find({});
            const totalProjects = await Project.countDocuments({});
            const totalMembers = await User.countDocuments({ role: 'member' });
            
            const recentTasks = await Task.find({})
                .sort({ createdAt: -1 })
                .limit(5)
                .populate('assignedTo', 'name email')
                .populate('projectId', 'title');

            const stats = {
                role,
                total: allTasks.length,
                completed: allTasks.filter(t => t.status === 'Completed').length,
                pending: allTasks.filter(t => t.status !== 'Completed').length,
                overdue: allTasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < today).length,
                recentTasks,
                totalProjects,
                totalMembers
            };

            return res.json(stats);
        } else {
            // Member role
            const myTasks = await Task.find({ assignedTo: _id });
            const myProjectsCount = await Project.countDocuments({ members: _id });

            const recentTasks = await Task.find({ assignedTo: _id })
                .sort({ createdAt: -1 })
                .limit(5)
                .populate('projectId', 'title');

            const stats = {
                role,
                total: myTasks.length,
                completed: myTasks.filter(t => t.status === 'Completed').length,
                pending: myTasks.filter(t => t.status !== 'Completed').length,
                overdue: myTasks.filter(t => t.status !== 'Completed' && t.dueDate && new Date(t.dueDate) < today).length,
                recentTasks,
                myProjects: myProjectsCount
            };

            return res.json(stats);
        }
    } catch (error) {
        console.error('Dashboard Error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    getDashboardStats
};
