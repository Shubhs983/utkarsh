// GET /api/admin/schools - gives all schools that belong to the logged-in admin.
// The admin id comes from the login token, so an admin can never see another admin's schools.
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');
const { School } = require('../models');

const router = express.Router();

router.get('/', requireLogin, requireRole('administration'), async (req, res) => {
  try {
    // Only schools whose "admin" field matches the logged-in admin
    const schools = await School.find({ admin: req.auth.id }).sort({ name: 1 });

    const list = schools
      .map((school) => ({
        id: school._id,
        name: school.name,
        district: school.district,
        state: school.state,
        latitude: Number(school.latitude),
        longitude: Number(school.longitude)
      }))
      // skip any school whose coordinates are not valid numbers
      .filter((school) => Number.isFinite(school.latitude) && Number.isFinite(school.longitude));

    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;