import React, { useContext } from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import './TopBar.css';

const TopBar = () => {
  const { user, searchQuery, setSearchQuery } = useContext(UserContext);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="btn-icon mobile-menu-btn">
          <Menu size={24} />
        </button>
        <div className="search-bar hidden md:flex">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search opportunities, skills..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="topbar-right">
        <button className="btn-icon notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info hidden md:block">
            <div className="user-name">
              {user.name} 
              {user.role === 'admin' && <span style={{marginLeft: '4px', fontSize: '10px', color: 'var(--warning)'}}>(Admin)</span>}
            </div>
            <div className="user-title">{user.title}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
