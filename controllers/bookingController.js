const { Booking, Room, User } = require('../models');

const createBooking = async (req, res) => {
  try {
    const { roomId, checkInDate, checkOutDate, paymentMethod } = req.body;

    const room = await Room.findByPk(roomId);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    if (room.status !== 'available') {
      return res.status(400).json({ message: 'Room is not available' });
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.price;

    const booking = await Booking.create({
      userId: req.user.id,
      roomId,
      checkInDate,
      checkOutDate,
      totalPrice,
      paymentMethod,
      status: 'pending'
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: 'Invalid booking data', error: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [{ model: Room }]
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [{ model: User }, { model: Room }]
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = 'cancelled';
    await booking.save();

    const room = await Room.findByPk(booking.roomId);
    if (room) {
      room.status = 'available';
      await room.save();
    }

    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const confirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status !== 'pending') {
      return res.status(400).json({ message: 'Booking cannot be confirmed' });
    }

    booking.status = 'confirmed';
    await booking.save();

    const room = await Room.findByPk(booking.roomId);
    if (room) {
      room.status = 'occupied';
      await room.save();
    }

    res.json({ message: 'Booking confirmed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const completeBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({ message: 'Booking cannot be completed' });
    }

    booking.status = 'completed';
    await booking.save();

    const room = await Room.findByPk(booking.roomId);
    if (room) {
      room.status = 'available';
      await room.save();
    }

    res.json({ message: 'Booking completed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (booking) {
      res.json(booking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStatistics = async (req, res) => {
  try {
    const totalBookings = await Booking.count();
    const confirmedBookings = await Booking.count({ where: { status: 'confirmed' } });
    const cancelledBookings = await Booking.count({ where: { status: 'cancelled' } });
    const pendingBookings = await Booking.count({ where: { status: 'pending' } });
    const completedBookings = await Booking.count({ where: { status: 'completed' } });

    const allBookings = await Booking.findAll({
      where: {
        status: {
          [require('sequelize').Op.ne]: 'cancelled'
        }
      }
    });
    
    const totalRevenue = allBookings.reduce((sum, booking) => sum + parseFloat(booking.totalPrice), 0);

    res.json({
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      pendingBookings,
      completedBookings,
      totalRevenue
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  confirmBooking,
  completeBooking,
  getBookingById,
  getStatistics
};
