// Picks the right collection for a login type.
const Teacher = require('./Teacher');
const Administrator = require('./Administrator');
const School = require('./School');

const modelsByRole = {
  teacher: Teacher,
  administration: Administrator
};

function getModelByRole(role) {
  return Object.prototype.hasOwnProperty.call(modelsByRole, role) ? modelsByRole[role] : null;
}

module.exports = { Teacher, Administrator, School, getModelByRole };