import api from './api.js';

export async function getAdminDashboard() {
  const { data } = await api.get('/admin/dashboard');
  return data;
}

export async function getAdminUsers() {
  const { data } = await api.get('/admin/users');
  return data;
}

export async function toggleAdminUserStatus(userId, status) {
  const { data } = await api.patch(`/admin/users/${userId}/status`, status ? { status } : {});
  return data;
}

export async function getAdminMemberships() {
  const { data } = await api.get('/admin/memberships');
  return data;
}

export async function createAdminMembership(payload) {
  const { data } = await api.post('/admin/memberships', payload);
  return data;
}

export async function updateAdminMembership(planId, payload) {
  const { data } = await api.put(`/admin/memberships/${planId}`, payload);
  return data;
}

export async function toggleAdminMembershipStatus(planId, isActive) {
  const { data } = await api.patch(`/admin/memberships/${planId}/status`, { isActive });
  return data;
}

export async function getAdminSubscriptions() {
  const { data } = await api.get('/admin/subscriptions');
  return data;
}

export async function getAdminPayments() {
  const { data } = await api.get('/admin/payments');
  return data;
}
