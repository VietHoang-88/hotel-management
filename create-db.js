const { Sequelize } = require('sequelize');
require('dotenv').config();

// Kết nối đến server MySQL mà không cần database cụ thể
const tempSequelize = new Sequelize('', process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
  logging: false
});

const createDatabase = async () => {
  try {
    await tempSequelize.authenticate();
    console.log('Đã kết nối đến MySQL server!');

    // Tạo database mới nếu chưa có
    await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log('Đã tạo database (nếu chưa có)!');

    await tempSequelize.close();

    // Đồng bộ models
    const { sequelize, User, Room, Booking } = require('./config/db');
    await sequelize.sync({ force: true });
    console.log('Đã đồng bộ models!');

    // Tạo dữ liệu mẫu
    const bcrypt = require('bcryptjs');

    const hashedPassword = await bcrypt.hash('123456', 10);
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);

    await User.bulkCreate([
      {
        name: 'Admin',
        email: 'admin@hotel.com',
        password: hashedAdminPassword,
        role: 'admin'
      },
      {
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        password: hashedPassword,
        role: 'user'
      }
    ]);

    await Room.bulkCreate([
      {
        roomNumber: '101',
        type: 'single',
        price: 500000,
        description: 'Phòng đơn tiện nghi',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa']
      },
      {
        roomNumber: '102',
        type: 'single',
        price: 500000,
        description: 'Phòng đơn thoải mái',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa']
      },
      {
        roomNumber: '201',
        type: 'double',
        price: 800000,
        description: 'Phòng đôi',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar']
      },
      {
        roomNumber: '202',
        type: 'double',
        price: 800000,
        description: 'Phòng đôi sang trọng',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh']
      },
      {
        roomNumber: '301',
        type: 'suite',
        price: 1500000,
        description: 'Phòng suite cao cấp',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh', 'Bồn tắm']
      }
    ]);

    console.log('');
    console.log('✅ Đã tạo dữ liệu mẫu thành công!');
    console.log('');
    console.log('Tài khoản admin:');
    console.log('Email: admin@hotel.com');
    console.log('Mật khẩu: admin123');
    console.log('');
    console.log('Tài khoản user:');
    console.log('Email: nguyenvana@example.com');
    console.log('Mật khẩu: 123456');
    console.log('');
    console.log('Đã tạo 5 phòng!');

    process.exit(0);
  } catch (error) {
    console.error('Lỗi:', error);
    process.exit(1);
  }
};

createDatabase();
