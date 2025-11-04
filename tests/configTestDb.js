const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelizeTestDb = new Sequelize(
    process.env.DB_NAME_TEST,
    process.env.DB_USER,
    process.env.DB_PASSWORD, {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        port: process.env.DB_PORT,
        logging: false,
    });

module.exports = sequelizeTestDb;