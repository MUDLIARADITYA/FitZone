import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

function AuthLayout() {
  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Link to="/" className="brand-link">
          <span className="brand-mark">
            <Icon name="fitness_center" size={22} />
          </span>
          <div className="brand-text">
            <span className="brand-title">FITZONE</span>
            <span className="brand-subtitle">FITNESS CLUB</span>
          </div>
        </Link>

        <Link to="/" className="auth-back-link">
          <Icon name="arrow_back" size={18} />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="auth-main">
        <Outlet />
      </main>

      <footer className="auth-footer">
        <p>© 2026 FITZONE Fitness Club · Transform Your Body. Transform Your Life.</p>
      </footer>
    </div>
  );
}

export default AuthLayout;
