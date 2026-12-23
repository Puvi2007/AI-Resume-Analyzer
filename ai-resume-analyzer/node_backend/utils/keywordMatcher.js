const STOPWORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", 
    "if", "in", "into", "is", "it", "no", "not", "of", "on", "or", 
    "such", "that", "the", "their", "then", "there", "these", 
    "they", "this", "to", "was", "will", "with", "can", "have", "has"
]);

const extractWords = (text) => {
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    return new Set(words);
};

const analyzeResume = (resumeText, jobDescription) => {
    const resumeWords = extractWords(resumeText);
    const jdWords = extractWords(jobDescription);
    
    const keywords = new Set(
        [...jdWords].filter(word => !STOPWORDS.has(word) && isNaN(word))
    );
    
    if (keywords.size === 0) {
        return {
            score: 0,
            missingKeywords: [],
            suggestions: ["Add more details to the job description."]
        };
    }
        
    const matchedKeywords = [...keywords].filter(kw => resumeWords.has(kw));
    const missingKeywords = [...keywords].filter(kw => !resumeWords.has(kw));
    
    const score = (matchedKeywords.length / keywords.size) * 100;

    const suggestions = [];
    if (score < 40) {
        suggestions.push("Your resume is missing many key terms from the job description.");
        suggestions.push("Use exact keywords from the job description.");
    } else if (score < 75) {
        suggestions.push("Add more relevant skills to improve your match.");
        suggestions.push("Include measurable achievements to stand out.");
    } else {
        suggestions.push("Great match! Your resume hits most key terms.");
        suggestions.push("Ensure your formatting is clean and professional.");
    }
    
    return {
        score: parseFloat(score.toFixed(2)),
        missingKeywords: missingKeywords.sort(),
        suggestions
    };
};

module.exports = { analyzeResume };
