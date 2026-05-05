import React from 'react';
import { User, LogOut, Users, Home } from 'lucide-react';

const Navbar = ({ user, onLogout, setView }) => {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setView('home')}>
        <div className="nav-logo-icon">UA</div>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>UserApp</h2>
      </div>

      <div className="nav-links">
        <button onClick={() => setView('users')} className="btn btn-outline" style={{ border: 'none' }}>
          <Users size={18} />
          <span>Users</span>
        </button>
        
        {user ? (
          <>
            <button onClick={() => setView('profile')} className="btn btn-outline" style={{ border: 'none' }}>
              <User size={18} />
              <span>{user.name}</span>
            </button>
            <button onClick={onLogout} className="btn btn-danger" style={{ border: 'none', padding: '0.5rem' }}>
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setView('login')} className="btn btn-outline">Login</button>
            <button onClick={() => setView('register')} className="btn btn-primary">Register</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
