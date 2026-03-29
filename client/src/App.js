import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import axios from 'axios';

// --- ১. প্রোফাইল পেজ কম্পোনেন্ট ---
const Profile = ({ user }) => {
  const [userPosts, setUserPosts] = useState([]);

  const fetchUserPosts = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/profile/${user.username}`);
      setUserPosts(res.data);
    } catch (err) { console.log("Profile Fetch Error:", err); }
  }, [user.username]);

  useEffect(() => {
    fetchUserPosts();
  }, [fetchUserPosts]);

  const handleDelete = async (postId) => {
    if (window.confirm("আপনি কি নিশ্চিত এই পোস্টটি ডিলিট করতে চান?")) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${postId}`);
        fetchUserPosts();
      } catch (err) { console.log(err); }
    }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <Link to="/" style={{ color: '#1877f2', textDecoration: 'none', fontWeight: 'bold' }}>← News Feed</Link>
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <img src={user.profilePic ? `http://localhost:5000/uploads/${user.profilePic}` : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover' }} alt="" />
          <h2>{user.username}</h2>
        </div>
        {userPosts.map(post => (
          <div key={post._id} style={postCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{post.username}</strong>
              <button onClick={() => handleDelete(post._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
            </div>
            <p>{post.content}</p>
            {post.image && <img src={`http://localhost:5000/uploads/${post.image}`} alt="" style={{ width: '100%', borderRadius: '8px' }} />}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- ২. হোম পেজ কম্পোনেন্ট ---
const Home = ({ user, setUser }) => {
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [posts, setPosts] = useState([]);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/posts/all');
      setPosts(res.data);
    } catch (err) { console.log(err); }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handlePost = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("username", user.username);
    formData.append("content", content);
    if (file) formData.append("image", file);
    await axios.post('http://localhost:5000/api/posts/create', formData);
    setContent(""); setFile(null); fetchPosts();
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h2 style={{ color: '#1877f2', margin: 0 }}>facebook</h2>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Link to="/profile" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'black' }}>
               <img src={user.profilePic ? `http://localhost:5000/uploads/${user.profilePic}` : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }} alt="" />
               <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>Profile</span>
            </Link>
            <button onClick={() => { localStorage.removeItem("user"); setUser(null); }} style={{ marginLeft: '15px', color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Logout</button>
          </div>
        </div>

        {/* Create Post */}
        <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
          <form onSubmit={handlePost}>
            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder={`আপনার মনের কথা লিখুন...`} style={{ width: '100%', border: 'none', outline: 'none', fontSize: '18px', resize: 'none' }} />
            <input type="file" onChange={e => setFile(e.target.files[0])} />
            <button type="submit" style={blueButtonStyle}>Post</button>
          </form>
        </div>

        {/* Feed */}
        {posts.map(post => (
          <div key={post._id} style={postCardStyle}>
            <strong>{post.username}</strong>
            <p>{post.content}</p>
            {post.image && <img src={`http://localhost:5000/uploads/${post.image}`} alt="" style={{ width: '100%', borderRadius: '8px' }} />}
            <div style={{ display: 'flex', marginTop: '10px', borderTop: '1px solid #efefef', paddingTop: '10px' }}>
               <button style={actionButtonStyle}>👍 Like ({post.likes ? post.likes.length : 0})</button>
               <button style={actionButtonStyle}>💬 Comment ({post.comments ? post.comments.length : 0})</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- ৩. মেইন অ্যাপ রাউটিং ও অথেনটিকেশন ---
function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);

  const Login = ({ setUser }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
            localStorage.setItem("user", JSON.stringify(res.data));
            setUser(res.data);
        } catch (err) { alert("ভুল তথ্য দিয়েছেন!"); }
    };
    return (
        <div style={authCenterStyle}><div style={authBoxStyle}>
            <h1 style={{ color: '#1877f2', textAlign: 'center' }}>facebook</h1>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} style={inputStyle} />
                <input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} style={inputStyle} />
                <button type="submit" style={blueButtonStyle}>Log In</button>
            </form>
            <p style={{textAlign:'center'}}>No account? <a href="/register">Sign Up</a></p>
        </div></div>
    );
  };

  const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/auth/register", { username, email, password });
            alert("Success! Now Login.");
            window.location.replace("/login");
        } catch (err) { alert("Failed!"); }
    };
    return (
        <div style={authCenterStyle}><div style={authBoxStyle}>
            <h2>Sign Up</h2>
            <form onSubmit={handleRegister}>
                <input type="text" placeholder="Username" required onChange={e => setUsername(e.target.value)} style={inputStyle} />
                <input type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} style={inputStyle} />
                <input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} style={inputStyle} />
                <button type="submit" style={{...blueButtonStyle, backgroundColor:'#42b72a'}}>Register</button>
            </form>
        </div></div>
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Home user={user} setUser={setUser} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/login" />} />
        <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

// স্টাইলস
const postCardStyle = { backgroundColor: '#fff', padding: '15px', borderRadius: '8px', marginTop: '20px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' };
const blueButtonStyle = { width: '100%', padding: '10px', backgroundColor: '#1877f2', color: 'white', border: 'none', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };
const actionButtonStyle = { background: 'none', border: 'none', color: '#65676b', fontWeight: 'bold', cursor: 'pointer', flex: 1 };
const authCenterStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5' };
const authBoxStyle = { width: '380px', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' };
const inputStyle = { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '6px', border: '1px solid #dddfe2', boxSizing: 'border-box' };

export default App;