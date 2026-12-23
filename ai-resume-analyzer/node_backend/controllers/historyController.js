const Resume = require('../models/Resume')

const getHistory = async (req, res) => {
  try {
    const { userId } = req.params
    const records = await Resume.findAll({
      where: { userId: userId },
      order: [['createdAt', 'DESC']]
    })

    const resumes = records.map(r => ({
      id: r.id,
      name: r.name,
      score: r.score,
      missingKeywords: JSON.parse(r.missingKeywords),
      createdAt: r.createdAt
    }))

    res.json({ success: true, resumes: resumes })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
}

module.exports = { getHistory }