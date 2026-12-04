// Creates one demo account in each collection the first time the server runs.
const bcrypt = require('bcryptjs');
const { Teacher, Administrator } = require('./models');

async function seedDemoUsers() {
  if ((await Teacher.countDocuments()) === 0) {
    await Teacher.create({ username: 'teacher1', passwordHash: await bcrypt.hash('teacher123', 10) });
    console.log('Demo teacher created: teacher1 / teacher123');
  }
  if ((await Administrator.countDocuments()) === 0) {
    await Administrator.create({ username: 'admin1', passwordHash: await bcrypt.hash('admin123', 10) });
    console.log('Demo administrator created: admin1 / admin123');
  }
}

module.exports = seedDemoUsers;