const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePic: { type: String, default: "" } // এই লাইনটি যোগ করুন
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);