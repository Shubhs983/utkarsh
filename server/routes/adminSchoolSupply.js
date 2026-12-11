// GET /api/admin/school-supply - the logged-in admin's schools, each with a supply status.
// Used for the coloured markers on the map.
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');
const { School, SchoolMetric } = require('../models');
const { evaluateSupply, TOTAL_ITEMS } = require('../services/supplyStatus');

const router = express.Router();

router.get('/', requireLogin, requireRole('administration'), async (req, res) => {
  try {
    // 1. this admin's schools
    const schools = await School.find({ admin: req.auth.id }).sort({ name: 1 }).lean();

    // 2. the supply records of those schools
    const schoolIds = schools.map((school) => school._id);
    const metricsList = await SchoolMetric.find({ school: { $in: schoolIds } }).lean();
    const metricsBySchool = new Map(metricsList.map((metrics) => [metrics.school, metrics]));

    // 3. work out the status of every school
    const list = schools
      .map((school) => {
        const { status, shortages } = evaluateSupply(metricsBySchool.get(school._id));
        return {
          id: school._id,
          name: school.name,
          district: school.district,
          state: school.state,
          latitude: Number(school.latitude),
          longitude: Number(school.longitude),
          status,
          shortageCount: shortages.length,
          // only the 4 worst shortages are sent (for the popup)
          shortages: shortages.slice(0, 4).map(({ name, unit, quantity, minQuantity }) => ({
            name, unit, quantity, minQuantity
          }))
        };
      })
      .filter((school) => Number.isFinite(school.latitude) && Number.isFinite(school.longitude));

    res.json({ totalItems: TOTAL_ITEMS, schools: list });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;