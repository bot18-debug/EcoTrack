import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/profile.css';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    firstname: user?.firstname || '',
    lastname: user?.lastname || '',
    energyGoal: user?.energyGoal || 0,
    carbonGoal: user?.carbonGoal || 0,
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      setMessage('Profile updated successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to update profile');
    }
  };

  return (
    <div className="profile-container">
      <h1>User Profile</h1>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
        </div>
      )}
      <div className="card profile-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={user?.email} disabled />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input type="text" value={user?.username} disabled />
          </div>
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Energy Goal (kWh)</label>
            <input
              type="number"
              name="energyGoal"
              value={formData.energyGoal}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Carbon Goal (kg CO2)</label>
            <input
              type="number"
              name="carbonGoal"
              value={formData.carbonGoal}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}
