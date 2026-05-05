import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import UserList from './components/UserList';
import Profile from './components/Profile';
import api from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setView('login');
  };

  if (loading) return <div className="container">Loading Application...</div>;

  const renderView = () => {
    switch (view) {
      case 'login':
        return <Login onLoginSuccess={setUser} setView={setView} />;
      case 'register':
        return <Register onLoginSuccess={setUser} setView={setView} />;
      case 'profile':
        if (!user) {
          setView('login');
          return null;
        }
        return <Profile user={user} setUser={setUser} setView={setView} />;
      case 'users':
        if (!user) {
          setView('login');
          return null;
        }
        return <UserList setView={setView} />;
      default:
        return (
          <motion.div 
            className="container" 
            style={{ marginTop: '3rem' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-4">
              <h1 className="section-title">
                Full Stack User Management
              </h1>
              <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
                A modern assessment project featuring secure authentication, dynamic user management, and profile customization.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setView('users')} 
                  className="btn btn-primary"
                >
                  Get Started
                </motion.button>
                {!user && (
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setView('login')} 
                    className="btn btn-outline"
                  >
                    Sign In
                  </motion.button>
                )}
              </div>
            </div>
            
            <div className="grid">
              <motion.div className="card" whileHover={{ y: -10 }}>
                <h3>Authentication</h3>
                <p className="text-muted">Secure JWT-based auth with protected routes and password hashing.</p>
              </motion.div>
              <motion.div className="card" whileHover={{ y: -10 }}>
                <h3>Management</h3>
                <p className="text-muted">Full CRUD operations for managing system users with a clean interface.</p>
              </motion.div>
              <motion.div className="card" whileHover={{ y: -10 }}>
                <h3>Profiles</h3>
                <p className="text-muted">Personalized user profiles with cloud-ready image upload capabilities.</p>
              </motion.div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div>
      <div className="bg-animation">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <Navbar user={user} onLogout={handleLogout} setView={setView} />
      {renderView()}
    </div>
  );
}

export default App;
