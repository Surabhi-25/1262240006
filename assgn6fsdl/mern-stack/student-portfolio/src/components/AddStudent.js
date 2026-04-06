import React, { useState } from 'react';
import axios from 'axios';

function AddStudent() {
  const [form, setForm] = useState({ name: '', email: '', course: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/student/add', form)
      .then(() => {
        alert("Success! Data saved to MongoDB.");
        window.location.reload();
      });
  };

  const inputStyle = {
    backgroundColor: '#111',
    border: '1px solid #333',
    color: '#fff',
    padding: '12px',
    marginBottom: '15px',
    width: '100%',
    borderRadius: '5px',
    outline: 'none'
  };

  return (
    <div style={{ 
      background: '#0a0a0a', 
      padding: '30px', 
      borderRadius: '15px', 
      border: '1px solid #222',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      marginBottom: '30px'
    }}>
      <h3 style={{ color: '#38bdf8', marginBottom: '20px' }}>Register New Student</h3>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} placeholder="Full Name" onChange={e => setForm({...form, name: e.target.value})} required />
        <input style={inputStyle} placeholder="Email Address" onChange={e => setForm({...form, email: e.target.value})} required />
        <input style={inputStyle} placeholder="Course / Department" onChange={e => setForm({...form, course: e.target.value})} required />
        <button type="submit" style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#38bdf8',
          color: '#000',
          border: 'none',
          borderRadius: '5px',
          fontWeight: 'bold',
          cursor: 'pointer',
          textTransform: 'uppercase'
        }}>
          Save to Database
        </button>
      </form>
    </div>
  );
}
export default AddStudent;