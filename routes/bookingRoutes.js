const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getAllBookings, cancelBooking, confirmBooking, completeBooking, getBookingById, getStatistics } = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createBooking)
  .get(protect, admin, getAllBookings);

router.get('/mybookings', protect, getMyBookings);
router.get('/statistics', protect, admin, getStatistics);

router.route('/:id')
  .get(protect, getBookingById)
  .put(protect, cancelBooking);

router.put('/:id/confirm', protect, admin, confirmBooking);
router.put('/:id/complete', protect, admin, completeBooking);

module.exports = router;
