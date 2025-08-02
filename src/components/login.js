// src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async e => {
    e.preventDefault();

    try {
      const res = await fetch('https://e-commerce-backend-for-internshala.netlify.app/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Login successful!');
        navigate('/shop');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      alert('Login error');
      console.error(err);
    }
  };

  return (
    <div className="p-8 max-w-md min-h-screen mx-auto">
      <h2 className="text-xl mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} className="w-full p-2 border" />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} className="w-full p-2 border" />
        <button type="submit" className="w-full bg-green-600 text-white py-2">Login</button>
      </form>
    </div>
  );
}
