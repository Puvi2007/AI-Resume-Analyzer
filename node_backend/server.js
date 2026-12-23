const dotenv = require('dotenv')
dotenv.config()

const express = require('express')
const cors = require('cors')
const { sequelize, connectDB } = require('./config/db')
const Resume = require('./models/Resume')

connectDB()
sequelize.sync()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/upload', require('./routes/uploadRoute'))
app.use('/api/analyze', require('./routes/analyzeRoute'))
app.use('/api/history', require('./routes/historyRoute'))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT)
})