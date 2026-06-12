const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// Helper to delete local project image
const deleteLocalImage = (imageUrl) => {
  if (imageUrl && imageUrl.startsWith('/uploads/')) {
    const filename = imageUrl.replace('/uploads/', '');
    const filepath = path.join(__dirname, '..', 'uploads', filename);
    fs.unlink(filepath, (err) => {
      if (err) {
        console.error('Failed to delete local image:', err);
      }
    });
  }
};

// GET all projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single project
const getSingleProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create project
const createProject = async (req, res) => {
  try {
    const { title, description, techStack, githubUrl, liveUrl, featured, order } = req.body;

    let imageUrl = req.body.imageUrl || '';
    if (req.file) {
      // Use relative URL served statically by server.js
      imageUrl = `/uploads/${req.file.filename}`;
    }

    // Resilient parsing of techStack (can be array or comma-separated string)
    let parsedTechStack = [];
    if (Array.isArray(techStack)) {
      parsedTechStack = techStack;
    } else if (typeof techStack === 'string') {
      parsedTechStack = techStack.split(',').map(item => item.trim()).filter(Boolean);
    }

    const newProject = new Project({
      title,
      description,
      techStack: parsedTechStack,
      imageUrl,
      githubUrl,
      liveUrl,
      featured: featured === 'true' || featured === true,
      order: parseInt(order) || 0
    });

    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (err) {
    // If a file was uploaded but save failed, clean it up
    if (req.file) {
      fs.unlink(req.file.path, () => {});
    }
    res.status(400).json({ message: err.message });
  }
};

// PUT update project
const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const { title, description, techStack, githubUrl, liveUrl, featured, order } = req.body;

    let imageUrl = project.imageUrl;
    if (req.file) {
      // Delete old image if it was local
      deleteLocalImage(project.imageUrl);
      imageUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl !== undefined) {
      // If image URL is explicitly updated via text input
      if (req.body.imageUrl !== project.imageUrl) {
        deleteLocalImage(project.imageUrl);
        imageUrl = req.body.imageUrl;
      }
    }

    let parsedTechStack = project.techStack;
    if (techStack !== undefined) {
      if (Array.isArray(techStack)) {
        parsedTechStack = techStack;
      } else if (typeof techStack === 'string') {
        parsedTechStack = techStack.split(',').map(item => item.trim()).filter(Boolean);
      }
    }

    project.title = title !== undefined ? title : project.title;
    project.description = description !== undefined ? description : project.description;
    project.techStack = parsedTechStack;
    project.imageUrl = imageUrl;
    project.githubUrl = githubUrl !== undefined ? githubUrl : project.githubUrl;
    project.liveUrl = liveUrl !== undefined ? liveUrl : project.liveUrl;
    project.featured = featured !== undefined ? (featured === 'true' || featured === true) : project.featured;
    project.order = order !== undefined ? parseInt(order) || 0 : project.order;

    const updatedProject = await project.save();
    res.status(200).json(updatedProject);
  } catch (err) {
    if (req.file) {
      fs.unlink(req.file.path, () => {});
    }
    res.status(400).json({ message: err.message });
  }
};

// DELETE project
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Delete image file from uploads folder
    deleteLocalImage(project.imageUrl);

    await project.deleteOne();
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllProjects,
  getSingleProject,
  createProject,
  updateProject,
  deleteProject
};
