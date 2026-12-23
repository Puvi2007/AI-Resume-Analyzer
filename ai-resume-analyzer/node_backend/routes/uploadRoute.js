const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadResume } = require('../controllers/uploadController');

// Set up multer memory storage for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Route to handle resume upload
router.post('/', upload.single('resume'), uploadResume);

module.exports = router;