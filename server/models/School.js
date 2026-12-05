// Schools database -> MongoDB collection named "schools".
// Every school belongs to ONE administrator (the "admin" field).
// One administrator can have many schools.
const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // our own id, e.g. "school101"

  // Which administrator this school belongs to (the _id of a document in "administrators")
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'Administrator', required: true, index: true },

  name:      { type: String, required: true, trim: true },
  district:  { type: String, required: true, trim: true },
  state:     { type: String, required: true, trim: true },
  latitude:  { type: Number, required: true, min: -90, max: 90 },
  longitude: { type: Number, required: true, min: -180, max: 180 }
});

module.exports = mongoose.model('School', schoolSchema, 'schools');