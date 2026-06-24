const { sequelize } = require('../config/db');

const User = require('./User')(sequelize);
const Room = require('./Room')(sequelize);
const Booking = require('./Booking')(sequelize);

// Định nghĩa quan hệ
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });

Room.hasMany(Booking, { foreignKey: 'roomId' });
Booking.belongsTo(Room, { foreignKey: 'roomId' });

module.exports = { User, Room, Booking, sequelize };
