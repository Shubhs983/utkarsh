// POST /api/login  - checks username + password in the collection that matches the login type.
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getModelByRole } = require('../models');
const { JWT_SECRET } = require('../config');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const role = String(req.body.role || '');

    const Model = getModelByRole(role); // teachers or administrators collection
    if (!username || !password || !Model) {
      return res.status(400).json({ error: 'Please enter username and password' });
    }

    const user = await Model.findOne({ username });
    const passwordOk = user && (await bcrypt.compare(password, user.passwordHash));
    if (!passwordOk) {
      return res.status(401).json({ error: 'Invalid username, password or login type' });
    }

    const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { username: user.username, role } });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;