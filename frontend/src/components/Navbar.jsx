import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Icon from './Icon.jsx';

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'ADMIN' ? '/admin' : '/dashboard';

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark">
            <Icon name="fitness_center" size={22} />
          </span>
          <div className="brand-text">
            <span className="brand-title">FITZONE</span>
            <span className="brand-subtitle">FITNESS CLUB</span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <a href="/#about" className="nav-link" onClick={(e) => handleSectionLink(e, 'about')}>
            About
          </a>
          <a href="/#facilities" className="nav-link" onClick={(e) => handleSectionLink(e, 'facilities')}>
            Facilities
          </a>
          <a href="/#trainers" className="nav-link" onClick={(e) => handleSectionLink(e, 'trainers')}>
            Trainers
          </a>
          <NavLink
            to="/memberships"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Membership
          </NavLink>
          <a href="/#contact" className="nav-link" onClick={(e) => handleSectionLink(e, 'contact')}>
            Contact
          </a>
          {isAuthenticated && (
            <NavLink
              to={dashboardPath}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {user?.role === 'ADMIN' ? 'Admin' : 'Dashboard'}
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <Link to={dashboardPath} className="btn btn-secondary btn-sm">
                {user?.name?.split(' ')[0] || 'Account'}
              </Link>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Join Now
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="btn-icon mobile-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <nav aria-label="Mobile Navigation" className="mobile-drawer-nav">
            <Link to="/" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <a href="/#about" className="mobile-drawer-link" onClick={(e) => handleSectionLink(e, 'about')}>
              About
            </a>
            <a href="/#facilities" className="mobile-drawer-link" onClick={(e) => handleSectionLink(e, 'facilities')}>
              Facilities
            </a>
            <a href="/#trainers" className="mobile-drawer-link" onClick={(e) => handleSectionLink(e, 'trainers')}>
              Trainers
            </a>
            <Link to="/memberships" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
              Membership
            </Link>
            <a href="/#contact" className="mobile-drawer-link" onClick={(e) => handleSectionLink(e, 'contact')}>
              Contact
            </a>
            <div className="mobile-drawer-actions">
              {isAuthenticated ? (
                <>
                  <Link to={dashboardPath} className="btn btn-cream btn-full" onClick={() => setMobileOpen(false)}>
                    {user?.role === 'ADMIN' ? 'Admin Console' : 'Dashboard'}
                  </Link>
                  <button type="button" className="btn btn-primary btn-full" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-cream btn-full" onClick={() => setMobileOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary btn-full" onClick={() => setMobileOpen(false)}>
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
