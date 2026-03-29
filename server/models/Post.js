const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    username: { type: String, required: true },
    content: { type: String },
    image: { type: String },
    likes: { type: Array, default: [] }, // এখানে আমরা ইউজার আইডি সেভ রাখবো
    comments: [
        {
            username: String,
            text: String,
            createdAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);