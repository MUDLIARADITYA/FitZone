import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Icon from '../components/Icon.jsx';

function DashboardLayout({ roleLabel = 'Member Portal' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div className="container dashboard-header-inner">
          <Link to="/" className="brand-link">
            <span className="brand-mark">
              <Icon name="fitness_center" size={22} />
            </span>
            <div className="brand-text">
              <span className="brand-title">FITZONE</span>
              <span className="brand-subtitle">{roleLabel}</span>
            </div>
          </Link>

          <nav aria-label="Dashboard Navigation" className="dashboard-nav">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              User Dashboard
            </NavLink>
            {user?.role === 'ADMIN' && (
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Admin Dashboard
              </NavLink>
            )}
            <Link to="/memberships" className="btn btn-cream btn-sm">
              Memberships
            </Link>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
