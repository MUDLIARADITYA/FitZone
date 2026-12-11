import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import ApiError from '../utils/ApiError.js';

let razorpayInstance = null;

function isConfigured(value) {
  return Boolean(value && !String(value).startsWith('your_'));
}

export function getRazorpayKeyId() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!isConfigured(keyId)) {
    throw new ApiError(503, 'Razorpay Key ID is not configured on the server.');
  }
  return keyId;
}

export function getRazorpayKeySecret() {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!isConfigured(keySecret)) {
    throw new ApiError(503, 'Razorpay Key Secret is not configured on the server.');
  }
  return keySecret;
}

export function getRazorpayWebhookSecret() {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!isConfigured(secret)) {
    throw new ApiError(503, 'Razorpay Webhook Secret is not configured on the server.');
  }
  return secret;
}

export function getRazorpayClient() {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: getRazorpayKeyId(),
      key_secret: getRazorpayKeySecret(),
    });
  }
  return razorpayInstance;
}

export function verifyHmacSignature(payload, signature, secret) {
  if (!payload || !signature || !secret) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function verifyRazorpayPaymentSignature({ orderId, paymentId, signature, secretOverride }) {
  const secret = secretOverride || getRazorpayKeySecret();
  return verifyHmacSignature(`${orderId}|${paymentId}`, signature, secret);
}

export function verifyRazorpayWebhookSignature({ rawBody, signature, secretOverride }) {
  const secret = secretOverride || getRazorpayWebhookSecret();
  return verifyHmacSignature(rawBody, signature, secret);
}
