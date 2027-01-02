// GET /api/teacher/school-supplies - the supplies of the logged-in TEACHER's own school.
// The school is found from the teacher's document, so a teacher can only ever see their own school.
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');
const { Teacher, School, SchoolMetric } = require('../models');
const { buildSupplyDetails } = require('../services/supplyStatus');

const router = express.Router();

router.get('/', requireLogin, requireRole('teacher'), async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.auth.id).lean();
    if (!teacher) return res.status(401).json({ error: 'User not found' });

    // teacher has no school yet
    if (!teacher.school) return res.json({ assigned: false });

    const school = await School.findById(String(teacher.school)).lean();
    if (!school) {
      return res.status(404).json({
        error: 'The school linked to your account was not found. Please contact the administrator.'
      });
    }

    const metrics = await SchoolMetric.findOne({ school: school._id }).lean();

    res.json({
      assigned: true,
      school: { id: school._id, name: school.name, district: school.district, state: school.state },
      ...buildSupplyDetails(metrics)
    });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;