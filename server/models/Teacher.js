// Teacher database -> MongoDB collection named "teachers".
// Each teacher belongs to ONE school (the "school" field).
const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true }, // we never store plain passwords

  // The _id of the teacher's school in the "schools" collection, e.g. "school101".
  // (the same id that school_metrics uses in its "school" field)
  school: { type: String, ref: 'School', trim: true }
});

module.exports = mongoose.model('Teacher', teacherSchema, 'teachers');