const { Room } = require('../models');
const { Op } = require('sequelize');

const getRooms = async (req, res) => {
  try {
    const { type, status, minPrice, maxPrice, search } = req.query;
    let where = {};

    if (type) where.type = type;
    if (status) where.status = status;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }
    if (search) {
      where[Op.or] = [
        { roomNumber: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    const rooms = await Room.findAll({ where });
    
    // Parse amenities to array if it's a string
    const parsedRooms = rooms.map(room => {
      const roomData = room.toJSON();
      if (typeof roomData.amenities === 'string') {
        try {
          roomData.amenities = JSON.parse(roomData.amenities);
        } catch (e) {
          roomData.amenities = [];
        }
      } else if (!Array.isArray(roomData.amenities)) {
        roomData.amenities = [];
      }
      return roomData;
    });

    res.json(parsedRooms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getRoomById = async (req, res) => {
  try {
    const room = await Room.findByPk(req.params.id);

    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createRoom = async (req, res) => {
  try {
    const { roomNumber, type, price, description, amenities, status, image } = req.body;

    const roomExists = await Room.findOne({ where: { roomNumber } });

    if (roomExists) {
      return res.status(400).json({ message: 'Room already exists' });
    }

    const room = await Room.create({
      roomNumber,
      type,
      price,
      description,
      amenities,
      status,
      image
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(400).json({ message: 'Invalid room data', error: error.message });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await Room.findByPk(req.params.id);

    if (room) {
      room.roomNumber = req.body.roomNumber || room.roomNumber;
      room.type = req.body.type || room.type;
      room.price = req.body.price || room.price;
      room.description = req.body.description || room.description;
      room.amenities = req.body.amenities || room.amenities;
      room.status = req.body.status || room.status;
      room.image = req.body.image || room.image;

      const updatedRoom = await room.save();
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByPk(req.params.id);

    if (room) {
      await room.destroy();
      res.json({ message: 'Room removed' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom
};
