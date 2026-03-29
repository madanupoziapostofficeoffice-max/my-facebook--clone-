import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = ({ user }) => {
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:5000/api/posts/all');
    setPosts(res.data);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  const handlePost = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("username", user.username); // লগইন করা ইউজারের নাম যাবে
    formData.append("content", content);
    if (file) formData.append("image", file);

    try {
      await axios.post('http://localhost:5000/api/posts/create', formData);
      setContent("");
      setFile(null);
      fetchPosts();
    } catch (err) { console.log(err); }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
       <nav style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '600px', margin: '0 auto' }}>
          <h3>Welcome, {user.username}</h3>
          <button onClick={handleLogout} style={{ color: 'red', cursor: 'pointer' }}>Logout</button>
       </nav>
       {/* এখানে আগের পোস্ট বক্স এবং ফিড কোডগুলো থাকবে... */}
       {/* (আমি সংক্ষেপ করছি, আপনি আপনার আগের App.js এর UI অংশটি এখানে বসিয়ে দিন) */}
    </div>
  );
};

export default Home;