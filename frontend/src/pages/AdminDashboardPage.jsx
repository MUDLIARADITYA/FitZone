import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  createAdminMembership,
  getAdminDashboard,
  getAdminMemberships,
  getAdminPayments,
  getAdminSubscriptions,
  getAdminUsers,
  toggleAdminMembershipStatus,
  toggleAdminUserStatus,
  updateAdminMembership,
} from '../services/adminService.js';
import { getApiErrorMessage } from '../services/api.js';
import Icon from '../components/Icon.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

const TABS = [
  { id: 'users', label: 'Users' },
  { id: 'plans', label: 'Membership Plans' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'payments', label: 'Payments' },
];

const EMPTY_PLAN_FORM = {
  name: '',
  description: '',
  durationValue: 1,
  durationUnit: 'MONTH',
  price: 999,
  featuresText: '',
};

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function AdminDashboardPage() {
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [notice, setNotice] = useState('');

  const [stats, setStats] = useState({
    totalUsers: 0,
    activeMemberships: 0,
    expiredMemberships: 0,
    pendingSubscriptions: 0,
    totalVerifiedRevenue: 0,
  });
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [payments, setPayments] = useState([]);

  const [showPlanForm, setShowPlanForm] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [planForm, setPlanForm] = useState(EMPTY_PLAN_FORM);
  const [savingPlan, setSavingPlan] = useState(false);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const [dashRes, usersRes, plansRes, subsRes, payRes] = await Promise.all([
        getAdminDashboard(),
        getAdminUsers(),
        getAdminMemberships(),
        getAdminSubscriptions(),
        getAdminPayments(),
      ]);
      setStats(dashRes.stats || {});
      setUsers(usersRes.users || []);
      setPlans(plansRes.memberships || []);
      setSubscriptions(subsRes.subscriptions || []);
      setPayments(payRes.payments || []);
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, 'Unable to load admin dashboard data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleToggleUserStatus = async (u) => {
    setNotice('');
    setErrorMsg('');
    const nextStatus = u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      const res = await toggleAdminUserStatus(u._id, nextStatus);
      setUsers((prev) => prev.map((item) => (item._id === u._id ? res.user : item)));
      setNotice(res.message);
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, 'Unable to update user status.'));
    }
  };

  const handleTogglePlanStatus = async (plan) => {
    setNotice('');
    setErrorMsg('');
    try {
      const res = await toggleAdminMembershipStatus(plan._id, !plan.isActive);
      setPlans((prev) =>
        prev.map((item) => (item._id === plan._id ? res.membership : item))
      );
      setNotice(res.message);
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, 'Unable to update plan status.'));
    }
  };

  const openCreatePlan = () => {
    setEditingPlanId(null);
    setPlanForm(EMPTY_PLAN_FORM);
    setShowPlanForm(true);
  };

  const openEditPlan = (plan) => {
    setEditingPlanId(plan._id);
    setPlanForm({
      name: plan.name || '',
      description: plan.description || '',
      durationValue: plan.durationValue || 1,
      durationUnit: plan.durationUnit || 'MONTH',
      price: plan.price || 0,
      featuresText: (plan.features || []).join(', '),
    });
    setShowPlanForm(true);
  };

  const handlePlanSubmit = async (e) => {
    e.preventDefault();
    setSavingPlan(true);
    setNotice('');
    setErrorMsg('');
    const payload = {
      name: planForm.name.trim(),
      description: planForm.description.trim(),
      durationValue: Number(planForm.durationValue),
      durationUnit: planForm.durationUnit,
      price: Number(planForm.price),
      features: planForm.featuresText
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean),
    };

    try {
      if (editingPlanId) {
        const res = await updateAdminMembership(editingPlanId, payload);
        setPlans((prev) =>
          prev.map((p) => (p._id === editingPlanId ? res.membership : p))
        );
        setNotice('Membership plan updated.');
      } else {
        const res = await createAdminMembership(payload);
        setPlans((prev) => [...prev, res.membership]);
        setNotice('Membership plan created.');
      }
      setShowPlanForm(false);
      setEditingPlanId(null);
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, 'Unable to save membership plan.'));
    } finally {
      setSavingPlan(false);
    }
  };

  const query = search.trim().toLowerCase();

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.status?.toLowerCase().includes(query)
  );

  const filteredPlans = plans.filter((p) => p.name?.toLowerCase().includes(query));

  const filteredSubs = subscriptions.filter(
    (s) =>
      s.userId?.name?.toLowerCase().includes(query) ||
      s.planSnapshot?.name?.toLowerCase().includes(query) ||
      s.status?.toLowerCase().includes(query)
  );

  const filteredPayments = payments.filter(
    (p) =>
      p.userId?.name?.toLowerCase().includes(query) ||
      p.razorpayOrderId?.toLowerCase().includes(query) ||
      p.status?.toLowerCase().includes(query)
  );

  const kpiCards = [
    { label: 'Total Users', value: stats.totalUsers ?? 0, icon: 'group' },
    { label: 'Active Memberships', value: stats.activeMemberships ?? 0, icon: 'verified_user' },
    { label: 'Expired Memberships', value: stats.expiredMemberships ?? 0, icon: 'event_busy' },
    { label: 'Pending Subscriptions', value: stats.pendingSubscriptions ?? 0, icon: 'hourglass_top' },
    {
      label: 'Verified Revenue',
      value: `₹${Number(stats.totalVerifiedRevenue || 0).toLocaleString('en-IN')}`,
      icon: 'payments',
    },
  ];

  return (
    <div>
      <div className="dash-header-row">
        <div>
          <span className="eyebrow">Admin Console</span>
          <h1 className="headline-lg">FitZone Operations</h1>
          <p className="body-md">
            Live overview of registered users, memberships, plans, and verified Razorpay revenue.
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={loadAdminData}>
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiCards.map((stat) => (
          <div key={stat.label} className="card kpi-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="body-sm">{stat.label}</span>
              <span className="icon-box" style={{ width: '34px', height: '34px' }}>
                <Icon name={stat.icon} size={18} />
              </span>
            </div>
            <div className="headline-md tabular-nums">{loading ? '—' : stat.value}</div>
          </div>
        ))}
      </div>

      {errorMsg && (
        <div className="alert alert-error" style={{ marginBottom: '20px' }} role="alert">
          <Icon name="error" size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      {notice && (
        <div className="alert alert-success" style={{ marginBottom: '20px' }} role="status">
          <Icon name="check_circle" size={18} />
          <span>{notice}</span>
        </div>
      )}

      {/* Management Tabs */}
      <div className="tabs-bar" role="tablist" aria-label="Admin Management Sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              setSearch('');
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Toolbar */}
      <div className="toolbar-row">
        <div className="input-wrapper search-box">
          <span className="input-icon-left">
            <Icon name="search" size={18} />
          </span>
          <input
            type="search"
            placeholder={`Search ${activeTab}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-control has-left-icon"
          />
        </div>

        {activeTab === 'plans' && (
          <button type="button" className="btn btn-primary btn-sm" onClick={openCreatePlan}>
            <Icon name="add" size={18} />
            <span>Add Plan</span>
          </button>
        )}
      </div>

      {/* Create / Edit Membership Plan Form */}
      {activeTab === 'plans' && showPlanForm && (
        <div className="card dash-card" style={{ marginBottom: '24px' }}>
          <div className="plan-header">
            <h2 className="title-lg">
              {editingPlanId ? 'Edit Membership Plan' : 'Create Membership Plan'}
            </h2>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowPlanForm(false)}
            >
              Cancel
            </button>
          </div>
          <form onSubmit={handlePlanSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-row-2">
              <label className="form-field">
                <span className="form-label">Plan Name</span>
                <input
                  type="text"
                  required
                  value={planForm.name}
                  onChange={(e) => setPlanForm((f) => ({ ...f, name: e.target.value }))}
                  className="input-control"
                />
              </label>
              <label className="form-field">
                <span className="form-label">Price (INR)</span>
                <input
                  type="number"
                  min="0"
                  required
                  value={planForm.price}
                  onChange={(e) => setPlanForm((f) => ({ ...f, price: e.target.value }))}
                  className="input-control tabular-nums"
                />
              </label>
            </div>
            <div className="form-row-2">
              <label className="form-field">
                <span className="form-label">Duration Value</span>
                <input
                  type="number"
                  min="1"
                  required
                  value={planForm.durationValue}
                  onChange={(e) => setPlanForm((f) => ({ ...f, durationValue: e.target.value }))}
                  className="input-control tabular-nums"
                />
              </label>
              <label className="form-field">
                <span className="form-label">Duration Unit</span>
                <select
                  value={planForm.durationUnit}
                  onChange={(e) => setPlanForm((f) => ({ ...f, durationUnit: e.target.value }))}
                  className="input-control"
                >
                  <option value="MONTH">MONTH</option>
                  <option value="YEAR">YEAR</option>
                  <option value="DAY">DAY</option>
                </select>
              </label>
            </div>
            <label className="form-field">
              <span className="form-label">Features (comma-separated)</span>
              <input
                type="text"
                placeholder="Gym access, Fitness assessment, Progress tracking"
                value={planForm.featuresText}
                onChange={(e) => setPlanForm((f) => ({ ...f, featuresText: e.target.value }))}
                className="input-control"
              />
            </label>
            <button
              type="submit"
              disabled={savingPlan}
              className="btn btn-primary btn-sm"
              style={{ alignSelf: 'flex-start' }}
            >
              {savingPlan ? 'Saving...' : editingPlanId ? 'Update Plan' : 'Create Plan'}
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="card empty-state">
          <p className="body-md">Loading {activeTab}...</p>
        </div>
      ) : (
        <>
          {/* Users Table */}
          {activeTab === 'users' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center' }}>No users found.</td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => (
                      <tr key={u._id}>
                        <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>{u.name}</td>
                        <td>{u.email}</td>
                        <td className="tabular-nums">{u.phone}</td>
                        <td>{u.role}</td>
                        <td><StatusBadge status={u.status} /></td>
                        <td>
                          {u._id !== currentUser?.id && (
                            <button
                              type="button"
                              className="btn btn-cream btn-sm"
                              onClick={() => handleToggleUserStatus(u)}
                            >
                              {u.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Membership Plans Table */}
          {activeTab === 'plans' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Plan Name</th>
                    <th>Duration</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPlans.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center' }}>No membership plans found.</td>
                    </tr>
                  ) : (
                    filteredPlans.map((p) => (
                      <tr key={p._id}>
                        <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>{p.name}</td>
                        <td>{p.durationValue} {p.durationUnit}</td>
                        <td className="tabular-nums" style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                          ₹{Number(p.price || 0).toLocaleString('en-IN')}
                        </td>
                        <td><StatusBadge status={p.isActive ? 'ACTIVE' : 'INACTIVE'} /></td>
                        <td style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => openEditPlan(p)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-cream btn-sm"
                            onClick={() => handleTogglePlanStatus(p)}
                          >
                            {p.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Subscriptions Table */}
          {activeTab === 'subscriptions' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Plan</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubs.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center' }}>No subscriptions found.</td>
                    </tr>
                  ) : (
                    filteredSubs.map((s) => (
                      <tr key={s._id}>
                        <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                          {s.userId?.name || 'Member'}
                        </td>
                        <td>{s.planSnapshot?.name || 'Plan'}</td>
                        <td className="tabular-nums">{formatDate(s.startDate)}</td>
                        <td className="tabular-nums">{formatDate(s.endDate)}</td>
                        <td><StatusBadge status={s.status} /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Payments Table */}
          {activeTab === 'payments' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Razorpay Order ID</th>
                    <th>Razorpay Payment ID</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center' }}>No payment transactions found.</td>
                    </tr>
                  ) : (
                    filteredPayments.map((p) => (
                      <tr key={p._id}>
                        <td style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                          {p.userId?.name || 'Member'}
                        </td>
                        <td className="font-mono">{p.razorpayOrderId}</td>
                        <td className="font-mono">{p.razorpayPaymentId || '—'}</td>
                        <td className="tabular-nums">{formatDate(p.verifiedAt || p.createdAt)}</td>
                        <td className="tabular-nums" style={{ fontWeight: 600, color: 'var(--chocolate-brown)' }}>
                          ₹{Number(p.amount || 0).toLocaleString('en-IN')}
                        </td>
                        <td><StatusBadge status={p.status} /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AdminDashboardPage;
