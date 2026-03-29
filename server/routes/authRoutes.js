const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Post = require('../models/Post');

const storage = multer.diskStorage({
    destination: (req, file, cb) => { cb(null, 'uploads/'); },
    filename: (req, file, cb) => { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage: storage });

// ১. পোস্ট তৈরি
router.post('/create', upload.single('image'), async (req, res) => {
    try {
        const newPost = new Post({
            username: req.body.username,
            content: req.body.content,
            image: req.file ? req.file.filename : ""
        });
        const savedPost = await newPost.save();
        res.status(201).json(savedPost);
    } catch (err) { res.status(500).json(err); }
});

// ২. সব পোস্ট দেখা
router.get('/all', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (err) { res.status(500).json(err); }
});

// ৩. লাইক দেওয়া (লজিক আপডেট)
router.put('/like/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.likes.push(req.body.userId); // কে লাইক দিচ্ছে তার আইডি
        await post.save();
        res.status(200).json(post);
    } catch (err) { res.status(500).json(err); }
});

// ৪. কমেন্ট করা
router.put('/comment/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.comments.push({
            username: req.body.username,
            text: req.body.text
        });
        await post.save();
        res.status(200).json(post);
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;