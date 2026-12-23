const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { sequelize, connectDB } = require('./config/db')
dotenv.config()
connectDB()
// Sync models to DB
sequelize.sync({ force: false, alter: true }).then(() => {
    console.log('Database tables synced')
}).catch((err) => {
    console.log('Error syncing tables', err)
})
const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/auth', require('./routes/authRoute'))
app.use('/api/upload', require('./routes/uploadRoute'))
app.use('/api/analyze', require('./routes/analyzeRoute'))
app.use('/api/history', require('./routes/historyRoute'))
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log('Server running on port ' + PORT)
})