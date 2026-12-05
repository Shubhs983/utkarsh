// GET /api/admin/map - gives the logged-in admin's district, map centre and district boundary.
// The admin is found from the login token, so every admin automatically gets THEIR OWN district.
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');
const { Administrator } = require('../models');
const { fetchDistrictBoundary } = require('../services/districtBoundary');

const router = express.Router();

router.get('/', requireLogin, requireRole('administration'), async (req, res) => {
  try {
    // "+boundary" = also load the boundary field (it is hidden by default)
    const admin = await Administrator.findById(req.auth.id).select('+boundary');
    const hasMapData =
      admin && admin.district && typeof admin.centerLat === 'number' && typeof admin.centerLng === 'number';

    if (!hasMapData) {
      return res.status(404).json({ error: 'No district assigned to this admin' });
    }

    // First time only: download the boundary from OpenStreetMap and save it in the database.
    let boundary = admin.boundary || null;
    if (!boundary && admin.osmRelationId) {
      boundary = await fetchDistrictBoundary(admin.osmRelationId);
      if (boundary) {
        await Administrator.updateOne({ _id: admin._id }, { $set: { boundary } });
      }
    }

    res.json({
      district: admin.district,
      state: admin.state,
      center: [admin.centerLat, admin.centerLng],
      zoom: admin.zoom || 11,
      boundary // null if not available - the map still works without it
    });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;