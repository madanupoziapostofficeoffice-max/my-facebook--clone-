import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("user", JSON.stringify(res.data)); // ব্রাউজারে ইউজার সেভ করা
      setUser(res.data);
      window.location.reload();
    } catch (err) {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px', fontFamily: 'Arial' }}>
      <div style={{ width: '400px', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#1877f2', textAlign: 'center' }}>facebook</h1>
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email address" required onChange={e => setEmail(e.target.value)} style={inputStyle} />
          <input type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} style={inputStyle} />
          <button type="submit" style={buttonStyle}>Log In</button>
        </form>
        <hr />
        <p style={{ textAlign: 'center' }}>Don't have an account? <Link to="/register">Sign Up</Link></p>
      </div>
    </div>
  );
};

const inputStyle = { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '6px', border: '1px solid #ddd' };
const buttonStyle = { width: '100%', padding: '12px', backgroundColor: '#1877f2', color: 'white', border: 'none', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' };

export default Login;