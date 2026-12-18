const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const Room = require('./models/Room');
const Customer = require('./models/Customer');
const Booking = require('./models/Booking');

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.post('/api/rooms', async (req, res) => {
    try {
        const room = await Room.create(req.body);
        res.status(201).json(room);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/api/rooms', async (req, res) => {
    res.json(await Room.find());
});

app.get('/api/rooms/:id', async (req, res) => {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
});

app.put('/api/rooms/:id', async (req, res) => {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
});

app.delete('/api/rooms/:id', async (req, res) => {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json({ message: "Room deleted successfully" });
});

app.post('/api/customers', async (req, res) => {
    try {
        const customer = await Customer.create(req.body);
        res.status(201).json(customer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/api/customers', async (req, res) => {
    res.json(await Customer.find());
});

app.get('/api/customers/:id', async (req, res) => {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
});

app.put('/api/customers/:id', async (req, res) => {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
});

app.delete('/api/customers/:id', async (req, res) => {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted successfully" });
});

app.post('/api/bookings', async (req, res) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json(booking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('/api/bookings', async (req, res) => {
    res.json(await Booking.find().populate('customerId roomId'));
});

app.get('/api/bookings/:id', async (req, res) => {
    const booking = await Booking.findById(req.params.id).populate('customerId roomId');
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
});

app.get('/api/bookings/customer/:customerId', async (req, res) => {
    const bookings = await Booking.find({ customerId: req.params.customerId }).populate('roomId');
    res.json(bookings);
});

app.put('/api/bookings/:id/cancel', async (req, res) => {
    const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { bookingStatus: 'Cancelled' },
        { new: true }
    );
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});