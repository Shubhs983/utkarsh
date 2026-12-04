// All settings in one place.
require('dotenv').config();
module.exports = {
  PORT: 3000,
  MONGO_URI: process.env.MONGO_URI,
  // Secret used to sign login tokens. Change this for any real use.
  JWT_SECRET: process.env.JWT_SECRET
};