import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Target, Briefcase, User, LogOut } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import './Sidebar.css';

const Sidebar = () => {
  const { logout } = useContext(UserContext);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Skills Tracker', path: '/skills', icon: Target },
    { name: 'Opportunities', path: '/opportunities', icon: Briefcase },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">C</div>
          <span>CareerPulse</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className="nav-item text-danger" 
          onClick={handleLogout}
          style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', justifyContent: 'flex-start' }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
        <div className="pro-banner" style={{marginTop: '1rem'}}>
          <h4>Upgrade to Pro</h4>
          <p>Get advanced AI suggestions</p>
          <button className="btn btn-primary w-full" style={{marginTop: '0.5rem', padding: '0.4rem', fontSize: '0.8rem'}}>Upgrade</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
