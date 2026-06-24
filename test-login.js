async function testLogin() {
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'nguyenvana@example.com',
        password: '123456'
      })
    });
    const data = await res.json();
    console.log('Phản hồi thành công:');
    console.log('Status:', res.status);
    console.log('Data:', data);
    console.log('Token:', data.token);
    console.log('User:', data.user);
  } catch (err) {
    console.error('Lỗi:', err);
  }
}

testLogin();
