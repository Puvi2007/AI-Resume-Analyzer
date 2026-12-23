const fs = require('fs')
const pdfParse = require('pdf-parse')
const mammoth = require('mammoth')

const extractText = async (filePath) => {
  if (filePath.endsWith('.pdf')) {
    const dataBuffer = fs.readFileSync(filePath)
    const data = await pdfParse(dataBuffer)
    return data.text
  } else if (filePath.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ path: filePath })
    return result.value
  } else {
    return fs.readFileSync(filePath, 'utf8')
  }
}

module.exports = extractText