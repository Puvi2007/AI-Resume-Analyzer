const Resume = require('../models/Resume')
const { matchKeywords } = require('../utils/keywordMatcher')

const analyzeResume = async (req, res) => {
  try {
    const { name, resumeText, jobDescription } = req.body
    const result = matchKeywords(resumeText, jobDescription)

    let suggestions = []
    if (result.score < 40) {
      suggestions.push('Add more relevant skills from the job description')
    } else if (result.score < 70) {
      suggestions.push('Include measurable achievements in your resume')
    } else {
      suggestions.push('Good match, just fine tune a few keywords')
    }

    await Resume.create({
      name: name,
      resumeText: resumeText,
      jobDescription: jobDescription,
      score: result.score,
      missingKeywords: JSON.stringify(result.missingKeywords)
    })

    res.json({
      score: result.score,
      missingKeywords: result.missingKeywords,
      suggestions: suggestions
    })
  } catch (err) {
    res.status(500).json({ message: 'analyze failed', error: err.message })
  }
}

module.exports = { analyzeResume }