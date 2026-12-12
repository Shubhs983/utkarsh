// GET /api/admin/school-detail/:id - full supply details of ONE school (for the table).
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');
const { School, SchoolMetric } = require('../models');
const { buildSupplyDetails } = require('../services/supplyStatus');

const router = express.Router();

router.get('/:id', requireLogin, requireRole('administration'), async (req, res) => {
  try {
    // The school must belong to the logged-in admin. Without this check, an admin could
    // read another admin's school just by typing its id.
    const school = await School.findOne({ _id: req.params.id, admin: req.auth.id }).lean();
    if (!school) return res.status(404).json({ error: 'School not found' });

    const metrics = await SchoolMetric.findOne({ school: school._id }).lean();

    res.json({
      school: { id: school._id, name: school.name, district: school.district, state: school.state },
      ...buildSupplyDetails(metrics)
    });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;