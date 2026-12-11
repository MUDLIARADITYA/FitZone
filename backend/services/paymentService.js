import { Payment, Subscription } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { addCalendarDuration } from '../utils/dateUtils.js';

export async function activateSubscriptionFromVerifiedPayment({
  payment,
  razorpayPaymentId,
  amountInPaise,
  currency = 'INR',
}) {
  // Idempotent return if already verified
  if (payment.status === 'VERIFIED') {
    const existingSub = await Subscription.findById(payment.subscriptionId);
    return {
      alreadyVerified: true,
      payment,
      subscription: existingSub,
    };
  }

  const expectedPaise = Math.round(Number(payment.amount) * 100);
  if (String(currency).toUpperCase() !== payment.currency) {
    throw new ApiError(400, 'Payment currency mismatch.');
  }
  if (amountInPaise !== undefined && Number(amountInPaise) !== expectedPaise) {
    throw new ApiError(400, 'Payment amount mismatch.');
  }

  // Atomic guard to prevent duplicate concurrent verification
  const updatedPayment = await Payment.findOneAndUpdate(
    { _id: payment._id, status: { $ne: 'VERIFIED' } },
    {
      $set: {
        status: 'VERIFIED',
        razorpayPaymentId,
        verifiedAt: new Date(),
      },
    },
    { new: true }
  );

  if (!updatedPayment) {
    const alreadyDone = await Payment.findById(payment._id);
    const existingSub = await Subscription.findById(payment.subscriptionId);
    return {
      alreadyVerified: true,
      payment: alreadyDone,
      subscription: existingSub,
    };
  }

  const subscription = await Subscription.findById(updatedPayment.subscriptionId);
  if (!subscription) {
    throw new ApiError(404, 'Associated subscription not found.');
  }

  // Only activate/schedule if still PENDING
  if (subscription.status === 'PENDING') {
    const now = new Date();
    const existingActive = await Subscription.findOne({
      userId: subscription.userId,
      _id: { $ne: subscription._id },
      status: 'ACTIVE',
      endDate: { $gt: now },
    }).sort({ endDate: -1 });

    const existingScheduled = await Subscription.findOne({
      userId: subscription.userId,
      _id: { $ne: subscription._id },
      status: 'SCHEDULED',
      endDate: { $gt: now },
    });

    if (existingScheduled) {
      throw new ApiError(
        409,
        'Cannot activate subscription: an upcoming scheduled subscription already exists.'
      );
    }

    const startDate = existingActive ? new Date(existingActive.endDate) : now;
    const endDate = addCalendarDuration(
      startDate,
      subscription.planSnapshot.durationValue,
      subscription.planSnapshot.durationUnit
    );

    subscription.startDate = startDate;
    subscription.endDate = endDate;
    subscription.status = existingActive ? 'SCHEDULED' : 'ACTIVE';
    await subscription.save();
  }

  return {
    alreadyVerified: false,
    payment: updatedPayment,
    subscription,
  };
}

export async function markPaymentFailed({ payment, razorpayPaymentId = null }) {
  if (!payment || payment.status === 'VERIFIED') {
    return payment;
  }

  const updateFields = { status: 'FAILED' };
  if (razorpayPaymentId) {
    updateFields.razorpayPaymentId = razorpayPaymentId;
  }

  return Payment.findOneAndUpdate(
    { _id: payment._id, status: { $ne: 'VERIFIED' } },
    { $set: updateFields },
    { new: true }
  );
}
