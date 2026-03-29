const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const multer = require('multer');
const path = require('path');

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

// ২. সব পোস্ট দেখা (Home Feed)
router.get('/all', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (err) { res.status(500).json(err); }
});

// ৩. প্রোফাইল ফিড (নির্দিষ্ট ইউজার)
router.get('/profile/:username', async (req, res) => {
    try {
        const posts = await Post.find({ username: req.params.username }).sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (err) { res.status(500).json(err); }
});

// ৪. পোস্ট ডিলিট করা
router.delete('/:id', async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json("Post deleted successfully!");
    } catch (err) { res.status(500).json(err); }
});

// ৫. লাইক এবং ৬. কমেন্ট
router.put('/like/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.likes.push(req.body.userId);
        await post.save();
        res.status(200).json(post);
    } catch (err) { res.status(500).json(err); }
});

router.put('/comment/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.comments.push({ username: req.body.username, text: req.body.text });
        await post.save();
        res.status(200).json(post);
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;