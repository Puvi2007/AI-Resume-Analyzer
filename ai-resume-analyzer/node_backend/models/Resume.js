const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Resume = sequelize.define('Resume', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    resumeText: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    jobDescription: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    score: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    missingKeywords: {
        type: DataTypes.TEXT, // Store as JSON string
        allowNull: true
    }
}, {
    timestamps: true
});

// Associations
User.hasMany(Resume, { foreignKey: 'userId' });
Resume.belongsTo(User, { foreignKey: 'userId' });

module.exports = Resume;
