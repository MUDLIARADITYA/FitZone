import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-link">
              <span className="brand-mark">
                <Icon name="fitness_center" size={20} />
              </span>
              <span className="footer-brand-title">FITZONE</span>
            </div>
            <p className="footer-copy">
              Transform Your Body. Transform Your Life. Premium strength, cardio, and guided fitness memberships.
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-heading">Quick Links</span>
            <Link to="/#about" className="footer-link">About FitZone</Link>
            <Link to="/#facilities" className="footer-link">Gym Facilities</Link>
            <Link to="/#trainers" className="footer-link">Trainers</Link>
            <Link to="/memberships" className="footer-link">Membership Plans</Link>
          </div>

          <div className="footer-col">
            <span className="footer-heading">Contact &amp; Social</span>
            <span className="footer-link">42 Indiranagar 100 Feet Road, Bengaluru</span>
            <span className="footer-link tabular-nums">+91 80 4123 9876 · hello@fitzoneclub.in</span>
            <div className="footer-socials">
              <a href="#social-instagram" aria-label="FitZone Instagram" className="social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a href="#social-youtube" aria-label="FitZone YouTube" className="social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" />
                </svg>
              </a>
              <a href="#social-x" aria-label="FitZone X" className="social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FITZONE Fitness Club. All rights reserved.</span>
          <span>Crafted for strength, wellness &amp; community.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
