const { sequelize, User } = require('./config/db');
const bcrypt = require('bcryptjs');

async function addUsers() {
  try {
    await sequelize.authenticate();
    console.log('Kết nối DB thành công!');

    const hashedPassword = await bcrypt.hash('123456', 10);

    const users = await User.bulkCreate([
      {
        name: 'Lê Văn C',
        email: 'levanc@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        name: 'Phạm Thị D',
        email: 'phamthid@example.com',
        password: hashedPassword,
        role: 'user'
      }
    ]);

    console.log('\n✅ Đã tạo 2 user thành công!');
    users.forEach((user, index) => {
      console.log(`User ${index + 4}:`);
      console.log(`  ID: ${user.id}`);
      console.log(`  Tên: ${user.name}`);
      console.log(`  Email: ${user.email}`);
      console.log(`  Mật khẩu: 123456\n`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Lỗi:', error);
    process.exit(1);
  }
}

addUsers();
