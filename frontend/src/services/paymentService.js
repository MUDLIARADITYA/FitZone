import api from './api.js';

export async function createPaymentOrder(subscriptionId) {
  const { data } = await api.post('/payments/create-order', { subscriptionId });
  return data;
}

export async function verifyRazorpayPayment(payload) {
  const { data } = await api.post('/payments/verify', payload);
  return data;
}

export async function getMyPayments() {
  const { data } = await api.get('/payments/my');
  return data;
}

export function openRazorpayCheckout({
  order,
  user,
  planName,
  onSuccess,
  onFailure,
  onDismiss,
}) {
  if (!window.Razorpay) {
    onFailure?.(new Error('Razorpay Checkout SDK failed to load. Please refresh and try again.'));
    return;
  }

  const options = {
    key: order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency || 'INR',
    name: 'FITZONE Fitness Club',
    description: `${planName} Membership`,
    order_id: order.id,
    prefill: {
      name: user?.name || '',
      email: user?.email || '',
      contact: user?.phone || '',
    },
    theme: {
      color: '#D9682F',
    },
    handler: (response) => {
      onSuccess?.(response);
    },
    modal: {
      ondismiss: () => {
        onDismiss?.();
      },
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on('payment.failed', (resp) => {
    const reason = resp?.error?.description || 'Payment failed. Please try again.';
    onFailure?.(new Error(reason));
  });
  rzp.open();
}
