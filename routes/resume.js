const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const { getResume, updateResume } = require('../controllers/resumeController');

// PUBLIC - Get the latest resume
router.get('/', getResume);

// PROTECTED - Upload a new resume (expects form-data with 'file' field)
router.post('/', protect, upload.single('file'), updateResume);

module.exports = router;
