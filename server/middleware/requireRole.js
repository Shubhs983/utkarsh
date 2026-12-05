// Use AFTER requireLogin. Example: requireRole('administration')
function requireRole(role) {
  return (req, res, next) => {
    if (req.auth && req.auth.role === role) return next();
    res.status(403).json({ error: 'Not allowed' });
  };
}

module.exports = requireRole;