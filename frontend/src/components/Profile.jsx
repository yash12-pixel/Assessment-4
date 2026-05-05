import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Camera, Mail, User as UserIcon, Calendar, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = ({ user, setUser, setView }) => {
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/auth/me');
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const res = await api.post('/users/upload-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfile({ ...profile, profileImage: res.data.profileImage });
      alert('Profile picture updated!');
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || 'Upload failed';
      alert(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  if (!profile) return <div className="container">Loading...</div>;

  return (
    <motion.div 
      className="container" 
      style={{ maxWidth: '700px' }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <button onClick={() => setView('home')} className="btn btn-outline" style={{ padding: '0.5rem' }}>
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <motion.div 
          style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}
          whileHover={{ scale: 1.05 }}
        >
          <img 
            src={profile.profileImage.startsWith('http') ? profile.profileImage : `http://localhost:5000/${profile.profileImage}`} 
            alt={profile.name}
            style={{ width: '150px', height: '150px', borderRadius: '40px', objectFit: 'cover', border: '4px solid white', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
            onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=' + profile.name + '&background=6366f1&color=fff'; }}
          />
          <label 
            htmlFor="profile-upload" 
            className="btn btn-primary"
            style={{
              position: 'absolute',
              bottom: '-10px',
              right: '-10px',
              padding: '0.6rem',
              borderRadius: '15px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
          >
            <Camera size={20} />
            <input 
              type="file" 
              id="profile-upload" 
              hidden 
              onChange={handleUpload} 
              disabled={uploading}
            />
          </label>
        </motion.div>

        <h1 style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>{profile.name}</h1>
        <p className="text-muted" style={{ marginBottom: '2.5rem', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '2px', fontSize: '0.85rem', color: 'var(--primary)' }}>{profile.role}</p>

        <div className="grid" style={{ textAlign: 'left' }}>
          <motion.div className="card" style={{ padding: '1.5rem', background: 'rgba(79, 70, 229, 0.03)' }} whileHover={{ scale: 1.02 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
              <Mail size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Email Address</span>
            </div>
            <div style={{ marginTop: '0.5rem', fontWeight: '600', fontSize: '1.1rem' }}>{profile.email}</div>
          </motion.div>
          <motion.div className="card" style={{ padding: '1.5rem', background: 'rgba(79, 70, 229, 0.03)' }} whileHover={{ scale: 1.02 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
              <Calendar size={18} />
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Member Since</span>
            </div>
            <div style={{ marginTop: '0.5rem', fontWeight: '600', fontSize: '1.1rem' }}>{new Date(profile.createdAt).toLocaleDateString()}</div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
