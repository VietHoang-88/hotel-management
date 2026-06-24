const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
  }
);

const connectDB = async () => {
  try {
    const tempSequelize = new Sequelize('', process.env.DB_USER, process.env.DB_PASSWORD, {
      host: process.env.DB_HOST,
      dialect: 'mysql',
      logging: false
    });
    
    await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    await tempSequelize.close();
    
    await sequelize.authenticate();
    console.log('MySQL connected successfully');
    await sequelize.sync();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

// Import và khởi tạo models
const User = require('../models/User')(sequelize);
const Room = require('../models/Room')(sequelize);
const Booking = require('../models/Booking')(sequelize);

// Định nghĩa quan hệ
User.hasMany(Booking, { foreignKey: 'userId' });
Room.hasMany(Booking, { foreignKey: 'roomId' });
Booking.belongsTo(User, { foreignKey: 'userId' });
Booking.belongsTo(Room, { foreignKey: 'roomId' });

module.exports = { sequelize, connectDB, User, Room, Booking };
