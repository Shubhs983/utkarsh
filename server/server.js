// BACKEND for Utkarsh: handles login and checks who is logged in.
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv= require('dotenv');
dotenv.config();
console.log("Mongo URI:", process.env.MONGO_URI);

// ---------- SETTINGS ----------
const MONGO_URI = process.env.MONGO_URI;
// Secret used to sign login tokens. Change this for any real use.
const JWT_SECRET = process.env.JWT_SECRET;

// ---------- DATABASE ----------
const userSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true },   // we never store plain passwords
  role:         { type: String, enum: ['teacher', 'administration'], required: true }
});
const User = mongoose.model('User', userSchema);

// Creates two demo accounts the first time the server runs (only if no users exist).
async function seedDemoUsers() {
  const count = await User.countDocuments();
  if (count > 0) return;
  await User.create([
    { username: 'teacher1', passwordHash: await bcrypt.hash('teacher123', 10), role: 'teacher' },
    { username: 'admin1',   passwordHash: await bcrypt.hash('admin123', 10),   role: 'administration' }
  ]);
  console.log('Demo users created: teacher1 / teacher123  and  admin1 / admin123');
}

// ---------- SERVER ----------
const app = express();
app.use(express.json());

// Middleware: checks the token sent by the frontend before allowing access.
function requireLogin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Not logged in' });
  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Session expired, please log in again' });
  }
}

// ---------- API ROUTES ----------
// 1. Login: checks username + password + chosen login type
app.post('/api/login', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const role = String(req.body.role || '');

    if (!username || !password || !['teacher', 'administration'].includes(role)) {
      return res.status(400).json({ error: 'Please enter username and password' });
    }

    const user = await User.findOne({ username, role });
    const passwordOk = user && (await bcrypt.compare(password, user.passwordHash));
    if (!passwordOk) {
      return res.status(401).json({ error: 'Invalid username, password or login type' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { username: user.username, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// 2. Who am I? Used by the frontend to stay logged in after a page refresh.
app.get('/api/me', requireLogin, async (req, res) => {
  try {
    const user = await User.findById(req.auth.id);
    if (!user) return res.status(401).json({ error: 'User not found' });
    res.json({ username: user.username, role: user.role });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// ---------- START ----------
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDemoUsers();
    app.listen(3000, () => console.log('Backend running at http://localhost:3000'));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });