import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getMySubscriptions } from '../services/subscriptionService.js';
import {
  createPaymentOrder,
  getMyPayments,
  openRazorpayCheckout,
  verifyRazorpayPayment,
} from '../services/paymentService.js';
import { getApiErrorMessage } from '../services/api.js';
import Icon from '../components/Icon.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatDuration(snapshot) {
  if (!snapshot) return '—';
  const unit = String(snapshot.durationUnit || 'MONTH').toLowerCase();
  const label = Number(snapshot.durationValue) === 1 ? unit : `${unit}s`;
  return `${snapshot.durationValue} ${label.charAt(0).toUpperCase() + label.slice(1)}`;
}

function UserDashboardPage() {
  const { user, updateProfile } = useAuth();
  const [subLoading, setSubLoading] = useState(true);
  const [subError, setSubError] = useState('');
  const [activeSub, setActiveSub] = useState(null);
  const [scheduledSub, setScheduledSub] = useState(null);
  const [pendingSub, setPendingSub] = useState(null);

  const [payments, setPayments] = useState([]);
  const [payLoading, setPayLoading] = useState(true);
  const [checkoutBanner, setCheckoutBanner] = useState(null);

  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({ name: user.name || '', phone: user.phone || '' });
    }
  }, [user]);

  const loadDashboardData = useCallback(async () => {
    setSubLoading(true);
    setPayLoading(true);
    try {
      const [subData, payData] = await Promise.all([
        getMySubscriptions(),
        getMyPayments(),
      ]);
      setActiveSub(subData.activeSubscription || null);
      setScheduledSub(subData.scheduledSubscription || null);
      setPendingSub(subData.pendingSubscription || null);
      setPayments(payData.payments || []);
      setSubError('');
    } catch (err) {
      setSubError(getApiErrorMessage(err, 'Unable to load your dashboard data.'));
    } finally {
      setSubLoading(false);
      setPayLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleCompletePendingPayment = async () => {
    if (!pendingSub) return;
    setCheckoutBanner({ type: 'info', text: 'Opening Razorpay Checkout...' });
    try {
      const orderData = await createPaymentOrder(pendingSub._id);
      openRazorpayCheckout({
        order: orderData.order,
        user,
        planName: pendingSub.planSnapshot?.name || 'FitZone',
        onSuccess: async (rzpResponse) => {
          setCheckoutBanner({ type: 'info', text: 'Verifying payment...' });
          try {
            await verifyRazorpayPayment(rzpResponse);
            setCheckoutBanner({
              type: 'success',
              text: 'Payment verified! Your membership has been updated.',
            });
            await loadDashboardData();
          } catch (verifyErr) {
            setCheckoutBanner({
              type: 'error',
              text: getApiErrorMessage(verifyErr, 'Payment verification failed.'),
            });
          }
        },
        onFailure: (failErr) => {
          setCheckoutBanner({
            type: 'error',
            text: failErr?.message || 'Payment failed. Please retry.',
          });
        },
        onDismiss: () => {
          setCheckoutBanner({
            type: 'info',
            text: 'Checkout closed. Payment remains pending.',
          });
        },
      });
    } catch (err) {
      setCheckoutBanner({
        type: 'error',
        text: getApiErrorMessage(err, 'Unable to initiate payment.'),
      });
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    setSaving(true);
    try {
      await updateProfile({
        name: profile.name.trim(),
        phone: profile.phone.trim(),
      });
      setProfileMsg('Profile updated successfully.');
    } catch (err) {
      setProfileErr(getApiErrorMessage(err, 'Failed to update profile.'));
    } finally {
      setSaving(false);
    }
  };

  const primarySub = activeSub || pendingSub;

  return (
    <div>
      <div className="dash-header-row">
        <div>
          <span className="eyebrow">Member Dashboard</span>
          <h1 className="headline-lg">Welcome back, {user?.name || 'Member'}</h1>
          <p className="body-md">Manage your FitZone membership, profile, and payment receipts.</p>
        </div>

        <Link to="/memberships" className="btn btn-primary btn-sm">
          Explore Memberships
        </Link>
      </div>

      {checkoutBanner && (
        <div
          className={`alert ${
            checkoutBanner.type === 'error'
              ? 'alert-error'
              : checkoutBanner.type === 'success'
              ? 'alert-success'
              : 'alert-info'
          }`}
          style={{ marginBottom: '20px' }}
          role="status"
        >
          <Icon
            name={
              checkoutBanner.type === 'error'
                ? 'error'
                : checkoutBanner.type === 'success'
                ? 'check_circle'
                : 'info'
            }
            size={18}
          />
          <span>{checkoutBanner.text}</span>
        </div>
      )}

      <div className="dash-grid-2">
        {/* Current Membership Card */}
        <section className="card dash-card">
          <div className="plan-header">
            <div>
              <span className="eyebrow">Current Membership</span>
              <h2 className="title-lg" style={{ marginTop: '4px' }}>
                {subLoading
                  ? 'Loading...'
                  : primarySub
                  ? `${primarySub.planSnapshot?.name} Membership`
                  : 'No Active Membership'}
              </h2>
            </div>
            {primarySub && <StatusBadge status={primarySub.status} />}
          </div>

          {subLoading ? (
            <p className="body-md">Fetching your subscription details...</p>
          ) : subError ? (
            <div className="alert alert-error" role="alert">
              <Icon name="error" size={18} />
              <span>{subError}</span>
            </div>
          ) : primarySub ? (
            <>
              <p className="body-md">
                Duration: <strong>{formatDuration(primarySub.planSnapshot)}</strong> · Plan Price:{' '}
                <strong className="tabular-nums">
                  ₹{Number(primarySub.planSnapshot?.price || 0).toLocaleString('en-IN')}
                </strong>
              </p>

              <div className="meta-grid">
                <div>
                  <div className="body-sm">Status</div>
                  <div className="title-md">{primarySub.status}</div>
                </div>
                <div>
                  <div className="body-sm">Start Date</div>
                  <div className="title-md tabular-nums">{formatDate(primarySub.startDate)}</div>
                </div>
                <div>
                  <div className="body-sm">Expiry Date</div>
                  <div className="title-md tabular-nums">{formatDate(primarySub.endDate)}</div>
                </div>
                <div>
                  <div className="body-sm">Remaining Days</div>
                  <div className="title-md tabular-nums">
                    {primarySub.status === 'ACTIVE'
                      ? `${primarySub.remainingDays ?? 0} days`
                      : 'Awaiting payment'}
                  </div>
                </div>
              </div>

              {pendingSub && (
                <div className="alert alert-info" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>Pending Payment:</strong> {pendingSub.planSnapshot?.name} (₹
                    {Number(pendingSub.planSnapshot?.price || 0).toLocaleString('en-IN')})
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleCompletePendingPayment}
                  >
                    Complete Payment with Razorpay
                  </button>
                </div>
              )}

              {scheduledSub && (
                <div className="alert alert-info" style={{ marginTop: '6px' }}>
                  <Icon name="event" size={18} />
                  <div>
                    <strong>Upcoming Scheduled Membership:</strong>{' '}
                    {scheduledSub.planSnapshot?.name} ({formatDate(scheduledSub.startDate)} –{' '}
                    {formatDate(scheduledSub.endDate)})
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <span className="map-icon-circle">
                <Icon name="card_membership" size={24} />
              </span>
              <h3 className="title-md">You don&apos;t have an active membership yet</h3>
              <p className="body-sm" style={{ maxWidth: '380px' }}>
                Choose from our Monthly, Half-Yearly, or Annual plans to unlock full gym floor access.
              </p>
              <Link to="/memberships" className="btn btn-primary btn-sm">
                Explore Membership Plans
              </Link>
            </div>
          )}
        </section>

        {/* User Profile Card */}
        <section className="card dash-card">
          <div>
            <span className="eyebrow">Your Profile</span>
            <h2 className="title-lg" style={{ marginTop: '4px' }}>Account Details</h2>
          </div>

          {profileErr && (
            <div className="alert alert-error" role="alert">
              <Icon name="error" size={18} />
              <span>{profileErr}</span>
            </div>
          )}

          {profileMsg && (
            <div className="alert alert-success" role="status">
              <Icon name="check_circle" size={18} />
              <span>{profileMsg}</span>
            </div>
          )}

          <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <label className="form-field">
              <span className="form-label">Full Name</span>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                className="input-control"
              />
            </label>

            <label className="form-field">
              <span className="form-label">Email Address</span>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="input-control"
                style={{ opacity: 0.75 }}
              />
            </label>

            <label className="form-field">
              <span className="form-label">Phone Number</span>
              <input
                type="tel"
                required
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                className="input-control tabular-nums"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="btn btn-cream btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              {saving ? 'Saving...' : 'Update Profile'}
            </button>
          </form>
        </section>
      </div>

      {/* Payment History */}
      <section>
        <div style={{ marginBottom: '14px' }}>
          <span className="eyebrow">Billing</span>
          <h2 className="headline-md">Payment History</h2>
        </div>

        {payLoading ? (
          <div className="card empty-state">
            <p className="body-md">Loading payment history...</p>
          </div>
        ) : payments.length === 0 ? (
          <div className="card empty-state">
            <p className="body-md">No payment transactions recorded yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Razorpay Order ID</th>
                  <th>Razorpay Payment ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((pay) => (
                  <tr key={pay._id}>
                    <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                      {pay.subscriptionId?.planSnapshot?.name || 'Membership'}
                    </td>
                    <td className="font-mono">{pay.razorpayOrderId}</td>
                    <td className="font-mono">{pay.razorpayPaymentId || '—'}</td>
                    <td className="tabular-nums">{formatDate(pay.verifiedAt || pay.createdAt)}</td>
                    <td className="tabular-nums" style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                      ₹{Number(pay.amount || 0).toLocaleString('en-IN')}
                    </td>
                    <td><StatusBadge status={pay.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default UserDashboardPage;
