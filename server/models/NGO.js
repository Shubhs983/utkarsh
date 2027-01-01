// NGO / SHG database -> MongoDB collection named "ngos".
// An NGO can log in, but only after the authority approves it.
const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
  // login details (same as Teacher)
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true }, // we never store plain passwords

  // who they are
  name:               { type: String, required: true, trim: true },
  type:               { type: String, enum: ['NGO', 'SHG'], default: 'NGO' },
  registrationNumber: { type: String, required: true, unique: true, trim: true },
  contactPerson:      { type: String, trim: true },
  phone:              { type: String, trim: true },
  email:              { type: String, trim: true, lowercase: true },

  // ID proof (a link to the uploaded certificate; file upload comes later)
  idProofUrl: { type: String, trim: true },

  // the authority changes this after checking the documents
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('NGO', ngoSchema, 'ngos');