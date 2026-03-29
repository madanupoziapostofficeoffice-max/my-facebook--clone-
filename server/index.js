const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

// রাউটগুলো ইমপোর্ট করা
const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes'); // নতুন অথেনটিকেশন রাউট

dotenv.config();
const app = express();

// মিডলওয়্যার (Middleware)
app.use(express.json()); // JSON ডাটা পড়ার জন্য
app.use(cors());         // ফ্রন্টএন্ড-ব্যাকএন্ড কানেকশনের জন্য

// ইমেজ ফোল্ডারকে স্ট্যাটিক করা (যাতে লিঙ্কে ছবি দেখা যায়)
// এটি ছাড়া আপনার আপলোড করা ছবিগুলো ব্রাউজারে লোড হবে না
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ডাটাবেস কানেকশন (MongoDB Atlas)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

// এপিআই রাউট সেটআপ
app.use('/api/auth', authRoutes);  // লগইন ও সাইনআপের জন্য: http://localhost:5000/api/auth
app.use('/api/posts', postRoutes); // পোস্টের সব কাজের জন্য: http://localhost:5000/api/posts

// সার্ভার রানিং চেক করার জন্য একটি রুট পাথ
app.get('/', (req, res) => {
  res.send('Cromaweak Facebook Clone API is Running...');
});

// পোর্ট সেটআপ
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on: http://localhost:${PORT}`);
});