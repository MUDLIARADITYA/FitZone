import { Payment, Subscription, User } from '../models/index.js';
import ApiError from '../utils/ApiError.js';

export async function getAdminDashboard(req, res, next) {
  try {
    const now = new Date();

    const [
      totalUsers,
      activeMemberships,
      expiredMemberships,
      pendingSubscriptions,
      revenueAgg,
    ] = await Promise.all([
      User.countDocuments(),
      Subscription.countDocuments({ status: 'ACTIVE', endDate: { $gt: now } }),
      Subscription.countDocuments({ status: 'EXPIRED' }),
      Subscription.countDocuments({ status: 'PENDING' }),
      Payment.aggregate([
        { $match: { status: 'VERIFIED' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
    ]);

    const totalVerifiedRevenue = revenueAgg[0]?.total || 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        activeMemberships,
        expiredMemberships,
        pendingSubscriptions,
        totalVerifiedRevenue,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getAllUsersAdmin(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    return next(error);
  }
}

export async function toggleUserStatusAdmin(req, res, next) {
  try {
    const { id } = req.params;
    if (req.user._id.toString() === id) {
      return next(new ApiError(400, 'You cannot deactivate your own admin account.'));
    }

    const user = await User.findById(id);
    if (!user) {
      return next(new ApiError(404, 'User not found.'));
    }

    const requestedStatus = req.body?.status;
    if (requestedStatus && ['ACTIVE', 'INACTIVE'].includes(requestedStatus)) {
      user.status = requestedStatus;
    } else {
      user.status = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: `User status updated to ${user.status}.`,
      user,
    });
  } catch (error) {
    return next(error);
  }
}
