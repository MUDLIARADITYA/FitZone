import { Router } from 'express';
import {
  createMembership,
  getAllMembershipsAdmin,
  toggleMembershipStatus,
  updateMembership,
} from '../controllers/membershipController.js';
import { getAllSubscriptionsAdmin } from '../controllers/subscriptionController.js';
import { getAllPaymentsAdmin } from '../controllers/paymentController.js';
import {
  getAdminDashboard,
  getAllUsersAdmin,
  toggleUserStatusAdmin,
} from '../controllers/adminController.js';
import { authorizeRoles, protect } from '../middleware/auth.js';
import { validateRequired } from '../middleware/validateRequest.js';

const router = Router();

router.use(protect, authorizeRoles('ADMIN'));

// Dashboard & user management
router.get('/dashboard', getAdminDashboard);
router.get('/users', getAllUsersAdmin);
router.patch('/users/:id/status', toggleUserStatusAdmin);

// Membership plan management
router.get('/memberships', getAllMembershipsAdmin);
router.post(
  '/memberships',
  validateRequired(['name', 'durationValue', 'price']),
  createMembership
);
router.put('/memberships/:id', updateMembership);
router.patch('/memberships/:id/status', toggleMembershipStatus);

// Subscriptions & payments management
router.get('/subscriptions', getAllSubscriptionsAdmin);
router.get('/payments', getAllPaymentsAdmin);

export default router;
