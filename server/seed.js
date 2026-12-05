// Creates demo accounts the first time the server runs.
const bcrypt = require('bcryptjs');
const { Teacher, Administrator } = require('./models');

// admin1 manages Bengaluru Urban district (map opens centred on Bangalore)
const ADMIN1_DISTRICT = {
  district: 'Bengaluru Urban',
  state: 'Karnataka',
  centerLat: 12.9716,
  centerLng: 77.5946,
  zoom: 11,
  osmRelationId: 2020589 // OpenStreetMap id of the Bengaluru Urban district boundary
};

async function seedDemoUsers() {
  if ((await Teacher.countDocuments()) === 0) {
    await Teacher.create({ username: 'teacher1', passwordHash: await bcrypt.hash('teacher123', 10) });
    console.log('Demo teacher created: teacher1 / teacher123');
  }

  if ((await Administrator.countDocuments()) === 0) {
    await Administrator.create({
      username: 'admin1',
      passwordHash: await bcrypt.hash('admin123', 10),
      ...ADMIN1_DISTRICT
    });
    console.log('Demo administrator created: admin1 / admin123 (Bengaluru Urban)');
  } else {
    // admin1 already exists from an earlier version -> fill in only the fields it is missing
    const admin1 = await Administrator.findOne({ username: 'admin1' });
    if (admin1) {
      let changed = false;
      for (const [field, value] of Object.entries(ADMIN1_DISTRICT)) {
        if (admin1[field] === undefined || admin1[field] === null) {
          admin1.set(field, value);
          changed = true;
        }
      }
      if (changed) {
        await admin1.save();
        console.log('admin1 updated with district details: Bengaluru Urban');
      }
    }
  }
}

module.exports = seedDemoUsers;