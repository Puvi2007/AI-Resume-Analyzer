const { extractText } = require('../utils/extractText');

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'Missing file' });
        }

        const resumeText = await extractText(req.file.buffer, req.file.mimetype);
        
        res.json({
            success: true,
            resumeText
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

module.exports = { uploadResume };
