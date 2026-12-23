const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const extractText = async (fileBuffer, mimetype) => {
    try {
        if (mimetype === 'application/pdf') {
            const data = await pdfParse(fileBuffer);
            return data.text;
        } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ buffer: fileBuffer });
            return result.value;
        } else {
            throw new Error('Unsupported file type');
        }
    } catch (err) {
        throw new Error('Failed to extract text: ' + err.message);
    }
};

module.exports = { extractText };
