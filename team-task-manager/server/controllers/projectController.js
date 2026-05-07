const Project = require('../models/Project');
const Task = require('../models/Task');
const User = require('../models/User');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
    try {
        let projects;
        if (req.user.role === 'admin') {
            projects = await Project.find().populate('members', 'name email role');
        } else {
            projects = await Project.find({ members: req.user._id }).populate('members', 'name email role');
        }
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res) => {
    const { title, description, members } = req.body;

    try {
        // Ensure the creator is in the members list
        const projectMembers = members || [];
        if (!projectMembers.includes(req.user._id.toString())) {
            projectMembers.push(req.user._id);
        }

        const project = await Project.create({
            title,
            description,
            members: projectMembers,
            createdBy: req.user._id
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id).populate('members', 'name email role');

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Check if user is member or admin
        if (req.user.role !== 'admin' && !project.members.some(m => m._id.toString() === req.user._id.toString())) {
            return res.status(403).json({ message: 'Not authorized to view this project' });
        }

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate('members', 'name email role');

        res.json(updatedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Delete all tasks associated with this project
        await Task.deleteMany({ projectId: req.params.id });
        await project.deleteOne();

        res.json({ message: 'Project and its tasks removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProjects,
    createProject,
    getProjectById,
    updateProject,
    deleteProject
};
