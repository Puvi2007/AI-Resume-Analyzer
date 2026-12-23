const stopWords = ['a', 'an', 'the', 'is', 'and', 'or', 'to', 'of', 'in', 'for', 'with', 'on', 'at', 'as', 'by', 'be', 'this', 'that']

const cleanWords = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.includes(word))
}

const matchKeywords = (resumeText, jobDescription) => {
  const jobWords = [...new Set(cleanWords(jobDescription))]
  const resumeWords = new Set(cleanWords(resumeText))

  const matched = jobWords.filter(word => resumeWords.has(word))
  const missingKeywords = jobWords.filter(word => !resumeWords.has(word))

  const score = jobWords.length === 0 ? 0 : Math.round((matched.length / jobWords.length) * 100)

  return { score, missingKeywords }
}

module.exports = { matchKeywords }