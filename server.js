const express = require('express');
const app = express();

app.use(express.json());

let rooms = [];

app.post('/api/rooms', (req, res) => {
    const room = {
        id: rooms.length + 1,
        ...req.body,
        createdAt: new Date()
    };

    rooms.push(room);

    res.status(201).json({
        message: "Room added successfully",
        room: room
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});