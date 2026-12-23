const express = require('express')
const router = express.Router()
const { analyzeResumeController } = require('../controllers/analyzeController')

router.post('/', analyzeResumeController)

module.exports = router