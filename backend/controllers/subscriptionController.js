import { Membership, Subscription } from '../models/index.js';
import ApiError from '../utils/ApiError.js';
import { addCalendarDuration, getRemainingDays } from '../utils/dateUtils.js';

async function syncUserSubscriptions(userId) {
  const now = new Date();

  // Mark expired ACTIVE subscriptions
  await Subscription.updateMany(
    { userId, status: 'ACTIVE', endDate: { $lte: now } },
    { $set: { status: 'EXPIRED' } }
  );

  // Promote SCHEDULED subscription if its startDate has arrived and no ACTIVE exists
  const activeExists = await Subscription.findOne({
    userId,
    status: 'ACTIVE',
    endDate: { $gt: now },
  });

  if (!activeExists) {
    const readyScheduled = await Subscription.findOne({
      userId,
      status: 'SCHEDULED',
      startDate: { $lte: now },
      endDate: { $gt: now },
    }).sort({ startDate: 1 });

    if (readyScheduled) {
      readyScheduled.status = 'ACTIVE';
      await readyScheduled.save();
    }
  }
}

export async function createSubscription(req, res, next) {
  try {
    const { membershipId } = req.body;
    const userId = req.user._id;

    // 1. Validate plan exists and is active (never trust frontend prices/dates)
    const plan = await Membership.findById(membershipId);
    if (!plan || !plan.isActive) {
      return next(
        new ApiError(400, 'Selected membership plan is unavailable or inactive.')
      );
    }

    // 2. Sync any expired/scheduled subscriptions for this user
    await syncUserSubscriptions(userId);
    const now = new Date();

    // 3. Prevent overlapping active or scheduled memberships
    const existingScheduled = await Subscription.findOne({
      userId,
      status: 'SCHEDULED',
      endDate: { $gt: now },
    });

    if (existingScheduled) {
      return next(
        new ApiError(
          409,
          'You already have an upcoming scheduled membership. Overlapping subscriptions are not allowed.'
        )
      );
    }

    const existingActive = await Subscription.findOne({
      userId,
      status: 'ACTIVE',
      endDate: { $gt: now },
    }).sort({ endDate: -1 });

    // 4. Calculate startDate and endDate on the backend using calendar months
    const startDate = existingActive ? new Date(existingActive.endDate) : now;
    const endDate = addCalendarDuration(
      startDate,
      plan.durationValue,
      plan.durationUnit
    );

    // 5. Save snapshot of selected plan; status remains PENDING until payment verification
    const subscription = await Subscription.create({
      userId,
      membershipId: plan._id,
      planSnapshot: {
        name: plan.name,
        description: plan.description,
        durationValue: plan.durationValue,
        durationUnit: plan.durationUnit,
        price: plan.price,
        features: plan.features,
      },
      startDate,
      endDate,
      status: 'PENDING',
    });

    return res.status(201).json({
      success: true,
      message:
        'Subscription created in PENDING state. Complete payment verification to activate.',
      subscription,
      queuedAfterActive: Boolean(existingActive),
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMySubscriptions(req, res, next) {
  try {
    const userId = req.user._id;
    await syncUserSubscriptions(userId);

    const subscriptions = await Subscription.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    const now = new Date();
    const activeSubscription =
      subscriptions.find((s) => s.status === 'ACTIVE') || null;
    const scheduledSubscription =
      subscriptions.find((s) => s.status === 'SCHEDULED') || null;
    const pendingSubscription =
      subscriptions.find((s) => s.status === 'PENDING') || null;

    return res.status(200).json({
      success: true,
      activeSubscription: activeSubscription
        ? {
            ...activeSubscription,
            remainingDays: getRemainingDays(activeSubscription.endDate, now),
          }
        : null,
      scheduledSubscription,
      pendingSubscription,
      subscriptions: subscriptions.map((s) => ({
        ...s,
        remainingDays:
          s.status === 'ACTIVE' ? getRemainingDays(s.endDate, now) : 0,
      })),
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAllSubscriptionsAdmin(req, res, next) {
  try {
    const subscriptions = await Subscription.find()
      .populate('userId', 'name email phone')
      .populate('membershipId', 'name isActive')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      subscriptions,
    });
  } catch (error) {
    return next(error);
  }
}
