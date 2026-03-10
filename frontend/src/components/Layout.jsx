import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserCircle, LogOut, Bell } from 'lucide-react';
import './Layout.css';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/students', label: 'Students', icon: <Users size={20} /> },
  ];

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">ISET</div>
            <h2>Tracker</h2>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-item ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <Link to="/login" className="nav-item text-danger">
            <LogOut size={20} />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <div className="header-search">
            {/* Minimalist Header */}
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Educator Portal</h2>
          </div>
          <div className="header-actions flex items-center gap-4">
            <button className="icon-btn">
              <Bell size={20} />
            </button>
            <div className="user-profile flex items-center gap-2">
              <div className="avatar">
                <UserCircle size={32} />
              </div>
              <div className="user-info">
                <span className="user-name">Prof. Anderson</span>
                <span className="user-role text-muted">Admin Educator</span>
              </div>
            </div>
          </div>
        </header>
        
        <div className="content-body">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
