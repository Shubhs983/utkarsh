// Administration database -> MongoDB collection named "administrators".
// Add more administration fields here later.
const mongoose = require('mongoose');

const administratorSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true } // we never store plain passwords
});

module.exports = mongoose.model('Administrator', administratorSchema, 'administrators');