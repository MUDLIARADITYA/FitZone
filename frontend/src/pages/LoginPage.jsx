import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getApiErrorMessage } from '../services/api.js';
import Icon from '../components/Icon.jsx';

function LoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      const target =
        location.state?.from?.pathname ||
        (user.role === 'ADMIN' ? '/admin' : '/dashboard');
      navigate(target, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk || password.length < 6) {
      setErrorMsg('Please enter a valid email address and password.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await login({ email: email.trim(), password });
      const fallback = data.user?.role === 'ADMIN' ? '/admin' : '/dashboard';
      const target = location.state?.from?.pathname || fallback;
      navigate(target, { replace: true });
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card auth-card">
      <div>
        <span className="eyebrow">Member Sign In</span>
        <h1 className="headline-lg" style={{ marginTop: '4px' }}>Welcome Back</h1>
        <p className="body-md" style={{ marginTop: '6px' }}>
          Log in to manage your FitZone membership, view payment receipts, and check renewal dates.
        </p>
      </div>

      {errorMsg && (
        <div role="alert" className="alert alert-error">
          <Icon name="error" size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <label className="form-field">
          <span className="form-label">Email Address</span>
          <div className="input-wrapper">
            <span className="input-icon-left">
              <Icon name="mail" size={18} />
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-control has-left-icon"
            />
          </div>
        </label>

        <div className="form-field">
          <label htmlFor="login-password" className="form-label">Password</label>
          <div className="input-wrapper">
            <span className="input-icon-left">
              <Icon name="lock" size={18} />
            </span>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-control has-left-icon has-right-action"
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={18} />
            </button>
          </div>
        </div>

        <div className="auth-options-row">
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox-input"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember Me</span>
          </label>
          <a href="#forgot-password" className="inline-link" style={{ fontSize: '13px' }}>
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary btn-full"
          style={{ marginTop: '4px' }}
        >
          {submitting ? 'Signing in...' : 'Login'}
        </button>
      </form>

      <div className="auth-divider-footer">
        New to FitZone?{' '}
        <Link to="/register" className="inline-link">Create Account</Link>
      </div>
    </section>
  );
}

export default LoginPage;
