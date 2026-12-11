import api from './api.js';

export async function createSubscription(membershipId) {
  const { data } = await api.post('/subscriptions', { membershipId });
  return data;
}

export async function getMySubscriptions() {
  const { data } = await api.get('/subscriptions/my');
  return data;
}
