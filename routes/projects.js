const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const {
  getAllProjects,
  getSingleProject,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

// PUBLIC — anyone can read
router.get('/', getAllProjects);
router.get('/:id', getSingleProject);

// PROTECTED — admin only
router.post('/', protect, upload.single('image'), createProject);
router.put('/:id', protect, upload.single('image'), updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
