const Resume = require('../models/Resume');
const fs = require('fs');
const path = require('path');

// @desc    Get the current resume
// @route   GET /api/resume
// @access  Public
const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne().sort({ createdAt: -1 });
    if (!resume) {
      return res.status(404).json({ message: 'No resume found' });
    }
    res.status(200).json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Upload/Update resume
// @route   POST /api/resume
// @access  Private (Admin)
const updateResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    const originalName = req.file.originalname;

    // Optional: Delete the old resume file from the filesystem to save space
    const oldResume = await Resume.findOne().sort({ createdAt: -1 });
    if (oldResume && oldResume.fileUrl) {
      const oldFilePath = path.join(__dirname, '..', oldResume.fileUrl);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    // Instead of creating many records, let's just update the single record if it exists, or create a new one.
    let resume = await Resume.findOne();
    if (resume) {
      resume.fileUrl = fileUrl;
      resume.originalName = originalName;
      await resume.save();
    } else {
      resume = await Resume.create({
        fileUrl,
        originalName
      });
    }

    res.status(200).json({ message: 'Resume uploaded successfully', resume });
  } catch (error) {
    // If there's an error but a file was uploaded, we should probably delete the new file, 
    // but for simplicity we'll just return the error.
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getResume,
  updateResume
};
