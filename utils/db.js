const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('testdb5', 'root', 'Google@123', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;
