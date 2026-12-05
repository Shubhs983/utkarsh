// Administration database -> MongoDB collection named "administrators".
// Each administrator is tied to ONE district.
const mongoose = require('mongoose');

const administratorSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true }, // we never store plain passwords

  // The district this admin manages
  district:  { type: String, required: true, trim: true },
  state:     { type: String, required: true, trim: true },

  // Where the district map should open (centre point + zoom level)
  centerLat: { type: Number, required: true },
  centerLng: { type: Number, required: true },
  zoom:      { type: Number, default: 11 },

  // OpenStreetMap "relation id" of the district. It is used to download the district's
  // boundary. Find it by searching the district on openstreetmap.org (the number in the URL).
  osmRelationId: { type: Number },

  // The district boundary (GeoJSON shape). It is filled in automatically the first time
  // the admin opens the map. "select: false" = not loaded unless we ask for it, because it is big.
  boundary: { type: mongoose.Schema.Types.Mixed, select: false }
});

module.exports = mongoose.model('Administrator', administratorSchema, 'administrators');