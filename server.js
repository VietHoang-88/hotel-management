require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Hotel Room Management API!',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        forgotPassword: 'POST /api/auth/forgotpassword',
        resetPassword: 'PUT /api/auth/resetpassword/:token',
        profile: 'GET /api/auth/profile',
        users: 'GET /api/auth/',
        user: 'GET /api/auth/:id',
        updateUser: 'PUT /api/auth/:id',
        deleteUser: 'DELETE /api/auth/:id'
      },
      rooms: {
        list: 'GET /api/rooms',
        detail: 'GET /api/rooms/:id',
        create: 'POST /api/rooms',
        update: 'PUT /api/rooms/:id',
        delete: 'DELETE /api/rooms/:id'
      },
      bookings: {
        create: 'POST /api/bookings',
        list: 'GET /api/bookings',
        myBookings: 'GET /api/bookings/mybookings',
        statistics: 'GET /api/bookings/statistics',
        detail: 'GET /api/bookings/:id',
        cancel: 'PUT /api/bookings/:id'
      }
    }
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
