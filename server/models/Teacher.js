// Teacher database -> MongoDB collection named "teachers".
// Add more teacher fields here later (name, subject, etc.).
const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true } // we never store plain passwords
});

module.exports = mongoose.model('Teacher', teacherSchema, 'teachers');