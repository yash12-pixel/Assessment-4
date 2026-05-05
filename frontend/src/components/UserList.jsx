import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Trash2, Edit2, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserList = ({ setView }) => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [updateData, setUpdateData] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, statsRes] = await Promise.all([
        api.get('/users'),
        api.get('/users/stats')
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
      } catch (err) {
        alert('Error deleting user');
      }
    }
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setUpdateData({ name: user.name, email: user.email });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/users/${editingUser._id}`, updateData);
      setUsers(users.map(u => u._id === editingUser._id ? res.data : u));
      setEditingUser(null);
      alert('User updated successfully');
    } catch (err) {
      alert('Error updating user');
    }
  };

  if (loading) return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
        <X size={40} color="var(--primary)" />
      </motion.div>
    </div>
  );

  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button onClick={() => setView('home')} className="btn btn-outline" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="section-title" style={{ margin: 0 }}>User Management</h1>
        </div>
        <motion.div 
          className="card" 
          style={{ padding: '0.5rem 1.25rem' }}
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-muted">Total Users: </span>
          <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.25rem' }}>{stats?.totalUsers || 0}</span>
        </motion.div>
      </div>

      <div className="grid">
        <AnimatePresence>
          {users.map((user, index) => (
            <motion.div 
              key={user._id} 
              className="card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.05 }}
              layout
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <img 
                  src={user.profileImage.startsWith('http') ? user.profileImage : `http://localhost:5000/${user.profileImage}`} 
                  alt={user.name}
                  style={{ width: '56px', height: '56px', borderRadius: '14px', objectFit: 'cover', border: '2px solid white', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
                  onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=' + user.name + '&background=6366f1&color=fff'; }}
                />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{user.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>{user.email}</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
                <button onClick={() => handleEditClick(user)} className="btn btn-outline" style={{ padding: '0.5rem' }}>
                  <Edit2 size={18} />
                </button>
                <button onClick={() => handleDelete(user._id)} className="btn btn-danger" style={{ padding: '0.5rem' }}>
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {editingUser && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2>Edit User Details</h2>
              <button onClick={() => setEditingUser(null)} className="btn btn-outline" style={{ border: 'none', padding: '0.5rem' }}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  className="input" 
                  value={updateData.name}
                  onChange={(e) => setUpdateData({ ...updateData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="input" 
                  value={updateData.email}
                  onChange={(e) => setUpdateData({ ...updateData, email: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Update User
                </button>
                <button type="button" onClick={() => setEditingUser(null)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default UserList;
