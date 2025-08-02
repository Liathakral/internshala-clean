import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://e-commerce-backend-for-internshala.netlify.app/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Signup successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1000);
      } else {
        setMessage(data.message || 'Signup failed.');
      }
    } catch (err) {
      setMessage('Error: ' + err.message);
    }
  };
  return (
    <div className="max-w-md mx-auto min-h-screen mt-10 p-6 ">
      <h2 className="text-xl mb-4 font-bold">Signup</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" type="text" placeholder="Name" onChange={handleChange} required className="mb-3 w-full border p-2 rounded" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="mb-3 w-full border p-2 rounded" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required className="mb-3 w-full border p-2 rounded" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">Signup</button>
      </form>
      {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
      {}
      <p className="mt-4 text-sm text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-green-700 font-semibold hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
