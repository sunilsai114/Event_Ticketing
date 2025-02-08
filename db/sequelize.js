// db/sequelize.js

const { Sequelize } = require('sequelize');

// Ensure you use the exact DB name, user, and password
const sequelize = new Sequelize(
  'event_ticketing_db',    // DB name
  'event_user',            // user
  'event_pass',            // password
  {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
  }
);

module.exports = sequelize;
