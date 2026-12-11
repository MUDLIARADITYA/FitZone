import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getApiErrorMessage } from '../services/api.js';
import Icon from '../components/Icon.jsx';

function RegisterPage() {
  const { register, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (form.password !== form.confirmPassword || !form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!form.terms) {
      nextErrors.terms = 'You must accept the Terms and Conditions to continue.';
    }

    setErrors(nextErrors);
    setApiError('');
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setApiError(getApiErrorMessage(err, 'Unable to create account.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card auth-card">
      <div>
        <span className="eyebrow">Join FitZone</span>
        <h1 className="headline-lg" style={{ marginTop: '4px' }}>Create your account</h1>
        <p className="body-md" style={{ marginTop: '6px' }}>
          Register to select a membership plan, complete payment, and track your subscription.
        </p>
      </div>

      {(Object.keys(errors).length > 0 || apiError) && (
        <div role="alert" className="alert alert-error">
          <Icon name="error" size={20} />
          <div>
            <strong>{apiError || 'Please review the highlighted fields.'}</strong>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <label className="form-field">
          <span className="form-label">Full Name</span>
          <div className="input-wrapper">
            <span className="input-icon-left"><Icon name="person" size={18} /></span>
            <input
              type="text"
              placeholder="Aarav Sharma"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="input-control has-left-icon"
            />
          </div>
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>

        <label className="form-field">
          <span className="form-label">Email Address</span>
          <div className="input-wrapper">
            <span className="input-icon-left"><Icon name="mail" size={18} /></span>
            <input
              type="email"
              inputMode="email"
              placeholder="aarav.sharma@example.com"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="input-control has-left-icon"
            />
          </div>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <label className="form-field">
          <span className="form-label">Phone Number</span>
          <div className="input-wrapper">
            <span className="input-icon-left"><Icon name="call" size={18} /></span>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className="input-control has-left-icon tabular-nums"
            />
          </div>
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </label>

        <div className="form-field">
          <label htmlFor="reg-password" className="form-label">Password</label>
          <div className="input-wrapper">
            <span className="input-icon-left"><Icon name="lock" size={18} /></span>
            <input
              id="reg-password"
              type={showPass ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              className="input-control has-left-icon has-right-action"
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showPass ? 'Hide password' : 'Show password'}
              onClick={() => setShowPass((prev) => !prev)}
            >
              <Icon name={showPass ? 'visibility_off' : 'visibility'} size={18} />
            </button>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="reg-confirm-password" className="form-label">Confirm Password</label>
          <div className="input-wrapper">
            <span className="input-icon-left"><Icon name="lock_reset" size={18} /></span>
            <input
              id="reg-confirm-password"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={(e) => updateField('confirmPassword', e.target.value)}
              className="input-control has-left-icon has-right-action"
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              onClick={() => setShowConfirm((prev) => !prev)}
            >
              <Icon name={showConfirm ? 'visibility_off' : 'visibility'} size={18} />
            </button>
          </div>
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
        </div>

        <div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox-input"
              checked={form.terms}
              onChange={(e) => updateField('terms', e.target.checked)}
            />
            <span>
              I agree to the FitZone <a href="#terms" className="inline-link">Terms &amp; Conditions</a> and{' '}
              <a href="#privacy" className="inline-link">Privacy Policy</a>.
            </span>
          </label>
          {errors.terms && <span className="field-error" style={{ display: 'block', marginTop: '4px' }}>{errors.terms}</span>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary btn-full"
          style={{ marginTop: '4px' }}
        >
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="auth-divider-footer">
        Already have a FitZone account?{' '}
        <Link to="/login" className="inline-link">Login</Link>
      </div>
    </section>
  );
}

export default RegisterPage;
