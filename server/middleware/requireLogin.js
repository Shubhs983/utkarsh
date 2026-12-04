// Checks the login token sent by the frontend before allowing access to a route.
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

function requireLogin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Not logged in' });

  try {
    req.auth = jwt.verify(token, JWT_SECRET); // contains { id, role }
    next();
  } catch (err) {
    res.status(401).json({ error: 'Session expired, please log in again' });
  }
}

module.exports = requireLogin;