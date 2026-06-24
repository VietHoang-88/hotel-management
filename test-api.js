const http = require('http');

const BASE_URL = 'localhost';
const PORT = 3000;

let adminToken = '';
let userToken = '';
let testRoomId = '';
let testBookingId = '';
let testUserId = '';

// Helper function để gọi HTTP request
function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: PORT,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const jsonBody = JSON.parse(body);
          resolve({ status: res.statusCode, data: jsonBody });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Main test function
async function runTests() {
  console.log('='.repeat(60));
  console.log('🏨 TEST API HỆ THỐNG QUẢN LÝ KHÁCH SẠN');
  console.log('='.repeat(60));
  console.log();

  // Test 1: Đăng nhập Admin
  console.log('🔐 Test 1: Đăng nhập Admin');
  console.log('  POST /api/auth/login');
  try {
    const result = await makeRequest('POST', '/api/auth/login', {
      email: 'admin@hotel.com',
      password: 'admin123'
    });
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    if (result.status === 200) {
      adminToken = result.data.token;
      console.log('  Lưu token admin thành công!');
    }
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 2: Đăng nhập User
  console.log('🔐 Test 2: Đăng nhập User');
  console.log('  POST /api/auth/login');
  try {
    const result = await makeRequest('POST', '/api/auth/login', {
      email: 'nguyenvana@example.com',
      password: '123456'
    });
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    if (result.status === 200) {
      userToken = result.data.token;
      console.log('  Lưu token user thành công!');
    }
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 3: Xem tất cả Users (Admin)
  console.log('👥 Test 3: Xem tất cả Users (Admin)');
  console.log('  GET /api/auth/');
  try {
    const result = await makeRequest('GET', '/api/auth/', null, adminToken);
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    if (result.data && result.data.length > 0) {
      testUserId = result.data[0].id;
      console.log(`  Tìm thấy ${result.data.length} người dùng`);
    }
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 4: Xem tất cả Phòng
  console.log('🏨 Test 4: Xem tất cả Phòng');
  console.log('  GET /api/rooms');
  try {
    const result = await makeRequest('GET', '/api/rooms');
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    if (result.data && result.data.length > 0) {
      testRoomId = result.data[0].id;
      console.log(`  Tìm thấy ${result.data.length} phòng`);
    }
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 5: Tạo Phòng mới (Admin)
  console.log('🏨 Test 5: Tạo Phòng mới (Admin)');
  console.log('  POST /api/rooms');
  try {
    const result = await makeRequest('POST', '/api/rooms', {
      roomNumber: '401',
      type: 'suite',
      price: 2500000,
      description: 'Phòng Thượng Hải Vip',
      status: 'available',
      amenities: ['WiFi', 'TV', 'Điều Hòa', 'Mini Bar', 'Tủ Lạnh', 'Bồn Tắm']
    }, adminToken);
    console.log(`  Status: ${result.status} ${result.status === 201 ? '✅' : '❌'}`);
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 6: Đặt phòng (User)
  if (testRoomId) {
    console.log('📅 Test 6: Đặt phòng (User)');
    console.log('  POST /api/bookings');
    try {
      const result = await makeRequest('POST', '/api/bookings', {
        roomId: testRoomId,
        checkInDate: '2026-06-20',
        checkOutDate: '2026-06-25'
      }, userToken);
      console.log(`  Status: ${result.status} ${result.status === 201 ? '✅' : '❌'}`);
      if (result.status === 201 && result.data.id) {
        testBookingId = result.data.id;
        console.log('  Đặt phòng thành công!');
      }
      console.log('  Response:', JSON.stringify(result.data, null, 4));
    } catch (error) {
      console.log('  ❌ Lỗi:', error.message);
    }
    console.log();
  }

  // Test 7: Xem lịch sử đặt phòng (User)
  console.log('📅 Test 7: Xem lịch sử đặt phòng (User)');
  console.log('  GET /api/bookings/mybookings');
  try {
    const result = await makeRequest('GET', '/api/bookings/mybookings', null, userToken);
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  // Test 8: Xem thống kê (Admin)
  console.log('📊 Test 8: Xem thống kê (Admin)');
  console.log('  GET /api/bookings/statistics');
  try {
    const result = await makeRequest('GET', '/api/bookings/statistics', null, adminToken);
    console.log(`  Status: ${result.status} ${result.status === 200 ? '✅' : '❌'}`);
    console.log('  Response:', JSON.stringify(result.data, null, 4));
  } catch (error) {
    console.log('  ❌ Lỗi:', error.message);
  }
  console.log();

  console.log('='.repeat(60));
  console.log('✅ HOÀN THÀNH TẤT CẢ TEST!');
  console.log('='.repeat(60));
}

// Run all tests
runTests().catch(console.error);
