// BACKEND for Utkarsh - main file. It only connects everything together.
const express = require('express');
const mongoose = require('mongoose');
const { PORT, MONGO_URI } = require('./config');
const seedDemoUsers = require('./seed');

// Each API route lives in its own file inside /routes
const loginRoute = require('./routes/login');
const meRoute = require('./routes/me');
const adminMapRoute = require('./routes/adminMap');
const adminSchoolsRoute = require('./routes/adminSchools');
const adminSchoolSupplyRoute = require('./routes/adminSchoolSupply');
const adminSchoolDetailRoute = require('./routes/adminSchoolDetail');
const teacherSchoolSuppliesRoute = require('./routes/teacherSchoolSupplies');

const app = express();
app.use(express.json());

// ---------- API ROUTES ----------
app.use('/api/login', loginRoute);                                   // POST /api/login
app.use('/api/me', meRoute);                                         // GET  /api/me
app.use('/api/admin/map', adminMapRoute);                            // GET  /api/admin/map
app.use('/api/admin/schools', adminSchoolsRoute);                    // GET  /api/admin/schools
app.use('/api/admin/school-supply', adminSchoolSupplyRoute);         // GET  /api/admin/school-supply
app.use('/api/admin/school-detail', adminSchoolDetailRoute);         // GET  /api/admin/school-detail/:id
app.use('/api/teacher/school-supplies', teacherSchoolSuppliesRoute); // GET  /api/teacher/school-supplies

// ---------- START ----------
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDemoUsers();
    app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });