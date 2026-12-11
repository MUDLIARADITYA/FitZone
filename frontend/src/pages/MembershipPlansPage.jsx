import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getActiveMemberships } from '../services/membershipService.js';
import { createSubscription } from '../services/subscriptionService.js';
import {
  createPaymentOrder,
  openRazorpayCheckout,
  verifyRazorpayPayment,
} from '../services/paymentService.js';
import { getApiErrorMessage } from '../services/api.js';
import Icon from '../components/Icon.jsx';
import MembershipCard from '../components/MembershipCard.jsx';

const COMPARISON_ROWS = [
  { feature: 'Full Gym Floor Access', monthly: true, halfYearly: true, annual: true },
  { feature: 'Basic Workout Facilities', monthly: true, halfYearly: true, annual: true },
  { feature: 'Initial Fitness Assessment', monthly: false, halfYearly: true, annual: true },
  { feature: 'Progress Tracking', monthly: false, halfYearly: true, annual: true },
  { feature: 'Priority Support', monthly: false, halfYearly: false, annual: true },
];

const BENEFITS = [
  {
    icon: 'schedule',
    title: 'Extended Daily Hours',
    desc: 'Train any day between 5:00 AM and 11:00 PM with digital check-in.',
  },
  {
    icon: 'receipt_long',
    title: 'Instant Razorpay Receipts',
    desc: 'Transparent billing with downloadable payment history in your dashboard.',
  },
  {
    icon: 'sync_alt',
    title: 'Seamless Plan Upgrades',
    desc: 'Switch from Monthly to Half-Yearly or Annual anytime from your profile.',
  },
];

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function MembershipPlansPage() {
  const { isAuthenticated, user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectingId, setSelectingId] = useState(null);
  const [pendingSub, setPendingSub] = useState(null);
  const [paymentState, setPaymentState] = useState('idle'); // idle | pending | verifying | success | failed
  const [paymentMessage, setPaymentMessage] = useState('');
  const [verifiedSub, setVerifiedSub] = useState(null);
  const [authPrompt, setAuthPrompt] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadPlans() {
      try {
        const data = await getActiveMemberships();
        if (active) setPlans(data.memberships || []);
      } catch (err) {
        if (active) setErrorMsg(getApiErrorMessage(err, 'Unable to load membership plans.'));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadPlans();
    return () => {
      active = false;
    };
  }, []);

  const initiateCheckout = async (subscription) => {
    setPaymentState('pending');
    setPaymentMessage('Creating Razorpay order...');

    try {
      const orderData = await createPaymentOrder(subscription._id);
      setPaymentMessage('Complete your payment in Razorpay Checkout.');

      openRazorpayCheckout({
        order: orderData.order,
        user,
        planName: subscription.planSnapshot?.name || 'FitZone',
        onSuccess: async (rzpResponse) => {
          setPaymentState('verifying');
          setPaymentMessage('Verifying payment signature with server...');
          try {
            const verifyRes = await verifyRazorpayPayment(rzpResponse);
            setVerifiedSub(verifyRes.subscription);
            setPaymentState('success');
            setPaymentMessage(
              `Payment verified! Your ${verifyRes.subscription?.planSnapshot?.name} membership is now ${verifyRes.subscription?.status}.`
            );
          } catch (verifyErr) {
            setPaymentState('failed');
            setPaymentMessage(
              getApiErrorMessage(verifyErr, 'Payment verification failed. Please contact support.')
            );
          }
        },
        onFailure: (failErr) => {
          setPaymentState('failed');
          setPaymentMessage(failErr?.message || 'Payment failed. Please retry.');
        },
        onDismiss: () => {
          setPaymentState('pending');
          setPaymentMessage(
            'Payment was not completed. Your subscription remains PENDING until payment is verified.'
          );
        },
      });
    } catch (err) {
      setPaymentState('failed');
      setPaymentMessage(getApiErrorMessage(err, 'Unable to initiate Razorpay Checkout.'));
    }
  };

  const handleSelectPlan = async (plan) => {
    setAuthPrompt(false);
    setVerifiedSub(null);

    if (!isAuthenticated) {
      setAuthPrompt(true);
      return;
    }

    setSelectingId(plan._id);
    setPaymentState('pending');
    setPaymentMessage('Preparing your membership subscription...');

    try {
      const data = await createSubscription(plan._id);
      setPendingSub(data.subscription);
      await initiateCheckout(data.subscription);
    } catch (err) {
      setPaymentState('failed');
      setPaymentMessage(getApiErrorMessage(err, 'Unable to create subscription.'));
    } finally {
      setSelectingId(null);
    }
  };

  return (
    <>
      {/* Hero & Pricing Cards */}
      <section className="section-cream">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">Membership Plans</span>
            <h1 className="display-lg">CHOOSE YOUR FITNESS JOURNEY</h1>
            <p className="body-lg">Find the perfect membership plan to achieve your fitness goals.</p>
          </div>

          {authPrompt && (
            <div className="alert alert-info" style={{ marginBottom: '24px' }} role="status">
              <Icon name="info" size={20} />
              <div>
                <strong>Please sign in to purchase a membership plan.</strong>{' '}
                <Link to="/login" className="inline-link">Login</Link> or{' '}
                <Link to="/register" className="inline-link">Create Account</Link> to continue.
              </div>
            </div>
          )}

          {paymentState === 'failed' && (
            <div className="alert alert-error" style={{ marginBottom: '24px', justifyContent: 'space-between', alignItems: 'center' }} role="alert">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icon name="error" size={20} />
                <span>{paymentMessage}</span>
              </div>
              {pendingSub && (
                <button
                  type="button"
                  className="btn btn-cream btn-sm"
                  onClick={() => initiateCheckout(pendingSub)}
                >
                  Retry Payment
                </button>
              )}
            </div>
          )}

          {(paymentState === 'pending' || paymentState === 'verifying') && (
            <div className="alert alert-info" style={{ marginBottom: '24px', justifyContent: 'space-between', alignItems: 'center' }} role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icon name="hourglass_top" size={20} />
                <span>{paymentMessage}</span>
              </div>
              {pendingSub && paymentState === 'pending' && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => initiateCheckout(pendingSub)}
                >
                  Pay Now
                </button>
              )}
            </div>
          )}

          {paymentState === 'success' && verifiedSub && (
            <div className="alert alert-success" style={{ marginBottom: '24px' }} role="status">
              <Icon name="check_circle" size={20} />
              <div>
                <strong>{paymentMessage}</strong>{' '}
                Active period: {formatDate(verifiedSub.startDate)} – {formatDate(verifiedSub.endDate)}.{' '}
                <Link to="/dashboard" className="inline-link">Go to Dashboard</Link>
              </div>
            </div>
          )}

          {loading ? (
            <div className="card empty-state">
              <p className="body-md">Loading active membership plans...</p>
            </div>
          ) : errorMsg ? (
            <div className="alert alert-error" role="alert">
              <Icon name="error" size={20} />
              <span>{errorMsg}</span>
            </div>
          ) : plans.length === 0 ? (
            <div className="card empty-state">
              <h2 className="title-md">No active membership plans available right now.</h2>
              <p className="body-sm">Please check back shortly or contact our front desk.</p>
            </div>
          ) : (
            <div className="grid-3">
              {plans.map((plan) => (
                <MembershipCard
                  key={plan._id}
                  plan={plan}
                  onSelect={handleSelectPlan}
                  selectingId={selectingId}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-beige">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Compare Tiers</span>
            <h2 className="headline-lg">Membership comparison</h2>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Included Features</th>
                  <th>Monthly (₹999)</th>
                  <th>Half-Yearly (₹4,999)</th>
                  <th>Annual (₹8,999)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>{row.feature}</td>
                    <td>{row.monthly ? <Icon name="check_circle" size={20} className="text-success" label="Included" /> : '—'}</td>
                    <td>{row.halfYearly ? <Icon name="check_circle" size={20} className="text-success" label="Included" /> : '—'}</td>
                    <td>{row.annual ? <Icon name="check_circle" size={20} className="text-success" label="Included" /> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits & FAQ */}
      <section className="section-cream">
        <div className="container benefits-faq-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="eyebrow">Every Plan Includes</span>
            <h2 className="headline-md">Membership benefits</h2>
            {BENEFITS.map((b) => (
              <div key={b.title} className="card benefit-card">
                <Icon name={b.icon} size={20} />
                <div>
                  <h3 className="title-md">{b.title}</h3>
                  <p className="body-sm">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <span className="eyebrow">FAQ</span>
            <h2 className="headline-md">Frequently Asked Questions</h2>
            <details open className="card faq-item">
              <summary className="faq-summary">How does online membership payment work?</summary>
              <p className="faq-answer">
                After selecting a plan, you complete checkout securely via Razorpay using UPI, cards, or net banking. Your membership activates only after backend payment verification.
              </p>
            </details>
            <details className="card faq-item">
              <summary className="faq-summary">When does my membership start?</summary>
              <p className="faq-answer">
                Your membership activates immediately upon backend payment verification, and your start and expiry dates appear in your User Dashboard. If you already have an active plan, the new one is scheduled after it expires.
              </p>
            </details>
            <details className="card faq-item">
              <summary className="faq-summary">Can I upgrade my plan later?</summary>
              <p className="faq-answer">
                Yes. You can move from a Monthly plan to a Half-Yearly or Annual plan at any time through Membership Plans.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-beige">
        <div className="container">
          <div className="card cta-banner">
            <div style={{ maxWidth: '580px' }}>
              <h2 className="headline-md">Ready to begin your FitZone membership?</h2>
              <p className="body-md" style={{ marginTop: '6px' }}>
                Create your account in under a minute and unlock full access to our Indiranagar training floor.
              </p>
            </div>
            <div className="hero-cta-row" style={{ paddingTop: 0 }}>
              <Link to="/register" className="btn btn-primary">
                Create Account
              </Link>
              <Link to="/#contact" className="btn btn-cream">
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MembershipPlansPage;
