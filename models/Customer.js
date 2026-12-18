const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    customerName: String,
    email: String,
    phone: String,
    address: String,
    idProofType: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Customer', customerSchema);