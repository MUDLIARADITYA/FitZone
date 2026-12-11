import {
  getRazorpayClient,
  getRazorpayKeyId,
  verifyRazorpayPaymentSignature,
  verifyRazorpayWebhookSignature,
} from '../config/razorpay.js';
import { Payment, Subscription } from '../models/index.js';
import {
  activateSubscriptionFromVerifiedPayment,
  markPaymentFailed,
} from '../services/paymentService.js';
import ApiError from '../utils/ApiError.js';

export async function createOrder(req, res, next) {
  try {
    const { subscriptionId } = req.body;
    const userId = req.user._id;

    const subscription = await Subscription.findById(subscriptionId);
    if (!subscription) {
      return next(new ApiError(404, 'Subscription not found.'));
    }

    if (subscription.userId.toString() !== userId.toString()) {
      return next(
        new ApiError(403, 'You are not authorized to pay for this subscription.')
      );
    }

    if (subscription.status !== 'PENDING') {
      return next(
        new ApiError(400, `Subscription is already ${subscription.status}.`)
      );
    }

    const verifiedPayment = await Payment.findOne({
      subscriptionId: subscription._id,
      status: 'VERIFIED',
    });
    if (verifiedPayment) {
      return next(
        new ApiError(409, 'This subscription has already been paid and verified.')
      );
    }

    // Reuse an existing unpaid CREATED order for this subscription if available
    const existingOrder = await Payment.findOne({
      subscriptionId: subscription._id,
      userId,
      status: 'CREATED',
    });

    const amountInRupees = Number(subscription.planSnapshot?.price);
    const amountInPaise = Math.round(amountInRupees * 100);

    if (existingOrder) {
      return res.status(200).json({
        success: true,
        order: {
          id: existingOrder.razorpayOrderId,
          amount: Math.round(existingOrder.amount * 100),
          currency: existingOrder.currency,
          keyId: getRazorpayKeyId(),
        },
        payment: existingOrder,
      });
    }

    const razorpay = getRazorpayClient();
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `sub_${subscription._id.toString().slice(-12)}_${Date.now()}`,
      notes: {
        subscriptionId: subscription._id.toString(),
        userId: userId.toString(),
      },
    });

    const payment = await Payment.create({
      userId,
      subscriptionId: subscription._id,
      razorpayOrderId: order.id,
      amount: amountInRupees,
      currency: order.currency || 'INR',
      status: 'CREATED',
    });

    return res.status(201).json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency || 'INR',
        keyId: getRazorpayKeyId(),
      },
      payment,
    });
  } catch (error) {
    return next(error);
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const userId = req.user._id;

    const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
    if (!payment) {
      return next(new ApiError(404, 'Payment order record not found.'));
    }

    if (payment.userId.toString() !== userId.toString()) {
      return next(
        new ApiError(403, 'You are not authorized to verify this payment.')
      );
    }

    if (payment.status === 'VERIFIED') {
      const subscription = await Subscription.findById(payment.subscriptionId);
      return res.status(200).json({
        success: true,
        alreadyVerified: true,
        message: 'Payment already verified.',
        payment,
        subscription,
      });
    }

    const isSignatureValid = verifyRazorpayPaymentSignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!isSignatureValid) {
      return next(new ApiError(400, 'Invalid Razorpay payment signature.'));
    }

    // Confirm payment amount & currency from Razorpay API when available
    let amountInPaise = Math.round(Number(payment.amount) * 100);
    let currency = payment.currency;
    try {
      const razorpay = getRazorpayClient();
      const fetched = await razorpay.payments.fetch(razorpay_payment_id);
      if (fetched) {
        if (fetched.order_id && fetched.order_id !== razorpay_order_id) {
          return next(new ApiError(400, 'Razorpay payment does not match order ID.'));
        }
        if (fetched.status && !['captured', 'authorized'].includes(fetched.status)) {
          return next(new ApiError(400, `Payment is not captured (status: ${fetched.status}).`));
        }
        amountInPaise = fetched.amount;
        currency = fetched.currency;
      }
    } catch (fetchErr) {
      if (fetchErr instanceof ApiError) return next(fetchErr);
      // If Razorpay fetch fails due to transient network error after valid HMAC, proceed with stored amount check
    }

    const result = await activateSubscriptionFromVerifiedPayment({
      payment,
      razorpayPaymentId: razorpay_payment_id,
      amountInPaise,
      currency,
    });

    return res.status(200).json({
      success: true,
      alreadyVerified: result.alreadyVerified,
      message: 'Payment verified and membership updated.',
      payment: result.payment,
      subscription: result.subscription,
    });
  } catch (error) {
    return next(error);
  }
}

export async function handleWebhook(req, res, next) {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const rawBody = Buffer.isBuffer(req.body)
      ? req.body.toString('utf8')
      : typeof req.body === 'string'
      ? req.body
      : JSON.stringify(req.body);

    const isValid = verifyRazorpayWebhookSignature({ rawBody, signature });
    if (!isValid) {
      return next(new ApiError(400, 'Invalid Razorpay webhook signature.'));
    }

    const event = JSON.parse(rawBody);
    const eventType = event?.event;
    const paymentEntity = event?.payload?.payment?.entity;
    const orderEntity = event?.payload?.order?.entity;

    const orderId = paymentEntity?.order_id || orderEntity?.id;
    if (!orderId) {
      return res.status(200).json({ success: true, received: true, ignored: true });
    }

    const payment = await Payment.findOne({ razorpayOrderId: orderId });
    if (!payment) {
      return res.status(200).json({ success: true, received: true, ignored: true });
    }

    if (eventType === 'payment.captured' || eventType === 'order.paid') {
      await activateSubscriptionFromVerifiedPayment({
        payment,
        razorpayPaymentId: paymentEntity?.id || payment.razorpayPaymentId || `wh_${orderId}`,
        amountInPaise: paymentEntity?.amount,
        currency: paymentEntity?.currency || 'INR',
      });
    } else if (eventType === 'payment.failed') {
      await markPaymentFailed({
        payment,
        razorpayPaymentId: paymentEntity?.id || null,
      });
    }

    return res.status(200).json({ success: true, received: true });
  } catch (error) {
    return next(error);
  }
}

export async function getMyPayments(req, res, next) {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .populate('subscriptionId', 'planSnapshot status startDate endDate')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAllPaymentsAdmin(req, res, next) {
  try {
    const payments = await Payment.find()
      .populate('userId', 'name email phone')
      .populate('subscriptionId', 'planSnapshot status startDate endDate')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    return next(error);
  }
}
