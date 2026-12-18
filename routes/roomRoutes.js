const express = require('express');
const router = express.Router();
const Room = require('../models/Room');

// POST - Add a new room
router.post('/', async (req, res) => {
    try {
        const room = new Room(req.body);
        await room.save();
        res.status(201).json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;