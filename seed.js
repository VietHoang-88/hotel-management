const { User, Room, Booking, sequelize } = require('./models');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    await sequelize.sync({ force: true }); // Xóa và tạo lại bảng
    console.log('Đã kết nối và đồng bộ cơ sở dữ liệu!');

    // Tạo người dùng
    const hashedPassword = await bcrypt.hash('123456', 10);
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);

    await User.bulkCreate([
      {
        name: 'Quản trị viên',
        email: 'admin@hotel.com',
        password: hashedAdminPassword,
        role: 'admin'
      },
      {
        name: 'Trần Thị B',
        email: 'user@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        name: 'Lê Văn C',
        email: 'levanc@example.com',
        password: hashedPassword,
        role: 'user'
      }
    ]);

    // Danh sách ảnh bạn cung cấp
    const userImages = [
      'https://studiochupanhdep.com/Upload/Newsimages/phong-khach-san-tt-studio.jpg',
      'https://media-cdn.tripadvisor.com/media/photo-s/0a/18/e7/e0/rose-hotel.jpg',
      'https://acihome.vn/uploads/15/mau-thiet-ke-noi-that-phong-2-giuong-don-ben-trong-khach-san-3-4-5-sao-1.JPG',
      'https://studiochupanhdep.com/Upload/Images/Album/anh-phong-khach-san-dep-03.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9UV9aWuwYJZBXVfosPOanURgq0m8JESqRIA&s',
      'https://webhotel.vn/files/images/tin-tuc/thiet-ke-noi-that-phong-ngu-khach-san-3-sao(4).jpg',
      'https://housedesign.vn/wp-content/uploads/2020/03/giuong-ngu-khach-san.jpg',
      'https://betaviet.vn/wp-content/uploads/2024/11/phong-ngu-tong-mau-trang.png',
      'https://asiky.com/files/images/Article/tin-tuc/chup-anh-khach-san.jpg',
      'https://vinapad.com/wp-content/uploads/2019/01/Phong-ngu-khach-san-mini.jpg',
      'https://xhomesg.com.vn/wp-content/uploads/2024/08/dam-bao-tham-my-tong-the-va-lua-chon-phong-cach-phu-hop.jpg'
    ];

    // Tạo nhiều phòng theo đúng thứ tự tầng
    const rooms = [];
    
    // Tầng 1: 8 phòng Single
    for (let i = 1; i <= 8; i++) {
      rooms.push({
        roomNumber: `1${i.toString().padStart(2, '0')}`,
        type: 'single',
        price: 500000 + i * 10000,
        description: 'Phòng đơn tiện nghi, thoải mái, đầy đủ trang thiết bị hiện đại. Rất phù hợp cho khách đi công tác.',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa'],
        image: userImages[(i - 1) % userImages.length]
      });
    }

    // Tầng 2: 8 phòng Double
    for (let i = 1; i <= 8; i++) {
      rooms.push({
        roomNumber: `2${i.toString().padStart(2, '0')}`,
        type: 'double',
        price: 800000 + i * 10000,
        description: 'Phòng đôi rộng rãi, view đẹp, ban công thoáng mát. Lý tưởng cho cặp đôi đi du lịch.',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar'],
        image: userImages[(i + 7) % userImages.length]
      });
    }

    // Tầng 3: 8 phòng Suite
    for (let i = 1; i <= 8; i++) {
      rooms.push({
        roomNumber: `3${i.toString().padStart(2, '0')}`,
        type: 'suite',
        price: 1500000 + i * 20000,
        description: 'Phòng suite sang trọng, không gian rộng rãi, đầy đủ tiện nghi cao cấp. Phòng tắm có bồn tắm thư giãn.',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh', 'Bồn tắm'],
        image: userImages[(i + 14) % userImages.length]
      });
    }

    // Tầng 4: 7 phòng Family
    for (let i = 1; i <= 7; i++) {
      rooms.push({
        roomNumber: `4${i.toString().padStart(2, '0')}`,
        type: 'family',
        price: 2000000 + i * 30000,
        description: 'Phòng gia đình cực kỳ rộng rãi, đầy đủ tiện nghi, có giường trẻ em. Phù hợp cho gia đình 4-6 người.',
        status: 'available',
        amenities: ['WiFi', 'TV', 'Điều hòa', 'Mini bar', 'Tủ lạnh', 'Giường trẻ em'],
        image: userImages[(i + 21) % userImages.length]
      });
    }

    await Room.bulkCreate(rooms);

    console.log('Đã tạo dữ liệu mẫu thành công!');
    console.log('');
    console.log('Tài khoản admin:');
    console.log('Email: admin@hotel.com');
    console.log('Mật khẩu: admin123');
    console.log('');
    console.log('Tài khoản user:');
    console.log('Email: user@example.com');
    console.log('Mật khẩu: 123456');
    console.log('');
    console.log(`Đã tạo ${rooms.length} phòng với ẢNH CỦA BẠN:`);
    console.log('  - Tầng 1: 8 phòng Single (101-108)');
    console.log('  - Tầng 2: 8 phòng Double (201-208)');
    console.log('  - Tầng 3: 8 phòng Suite (301-308)');
    console.log('  - Tầng 4: 7 phòng Family (401-407)');

    process.exit(0);
  } catch (error) {
    console.error('Lỗi khi tạo dữ liệu mẫu:', error);
    process.exit(1);
  }
};

seedData();
