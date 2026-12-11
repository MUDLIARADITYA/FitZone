import api from './api.js';

export async function getActiveMemberships() {
  const { data } = await api.get('/memberships');
  return data;
}

export async function getMembershipById(id) {
  const { data } = await api.get(`/memberships/${id}`);
  return data;
}
