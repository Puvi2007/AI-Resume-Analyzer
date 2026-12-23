const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

const Resume = sequelize.define('Resume', {
  name: {
    type: DataTypes.STRING
  },
  resumeText: {
    type: DataTypes.TEXT
  },
  jobDescription: {
    type: DataTypes.TEXT
  },
  score: {
    type: DataTypes.FLOAT
  },
  missingKeywords: {
    type: DataTypes.TEXT
  }
})

module.exports = Resume