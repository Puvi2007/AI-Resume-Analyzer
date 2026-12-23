const extractText = require('../utils/extractText')

const uploadResume = async (req, res) => {
  try {
    const filePath = req.file.path
    const text = await extractText(filePath)
    res.json({ resumeText: text })
  } catch (err) {
    res.status(500).json({ message: 'upload failed', error: err.message })
  }
}

module.exports = { uploadResume }