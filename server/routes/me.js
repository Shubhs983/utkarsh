// GET /api/me  - tells the frontend who is logged in (keeps you logged in after refresh).
const express = require('express');
const requireLogin = require('../middleware/requireLogin');
const { getModelByRole } = require('../models');

const router = express.Router();

router.get('/', requireLogin, async (req, res) => {
  try {
    const Model = getModelByRole(req.auth.role);
    const user = Model && (await Model.findById(req.auth.id));
    if (!user) return res.status(401).json({ error: 'User not found' });
    res.json({ username: user.username, role: req.auth.role });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
