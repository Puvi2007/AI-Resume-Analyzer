const Resume = require('../models/Resume');
const { analyzeResume } = require('../utils/keywordMatcher');

const analyzeResumeController = async (req, res) => {
    try {
        const { userId, name, resumeText, jobDescription } = req.body;

        if (!userId || !name || !resumeText || !jobDescription) {
            return res.status(400).json({ success: false, error: 'Missing userId, name, resumeText, or jobDescription' });
        }

        const analysis = analyzeResume(resumeText, jobDescription);
        
        const resume = await Resume.create({
            userId,
            name,
            resumeText,
            jobDescription,
            score: analysis.score,
            missingKeywords: JSON.stringify(analysis.missingKeywords)
        });

        res.json({ 
            success: true, 
            score: analysis.score,
            missingKeywords: analysis.missingKeywords,
            suggestions: analysis.suggestions,
            resumeId: resume.id
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

module.exports = { analyzeResumeController };
