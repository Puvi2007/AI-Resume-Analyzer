const Resume = require('../models/Resume')

const getHistory = async (req, res) => {
  try {
    const records = await Resume.findAll({ order: [['createdAt', 'DESC']] })

    const history = records.map(r => ({
      name: r.name,
      score: r.score,
      missingKeywords: JSON.parse(r.missingKeywords),
      createdAt: r.createdAt
    }))

    res.json(history)
  } catch (err) {
    res.status(500).json({ message: 'history fetch failed', error: err.message })
  }
}

module.exports = { getHistory }