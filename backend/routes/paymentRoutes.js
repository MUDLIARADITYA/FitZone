import { Router } from 'express';
import {
  createOrder,
  getMyPayments,
  verifyPayment,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';
import { validateRequired } from '../middleware/validateRequest.js';

const router = Router();

router.use(protect);

router.post('/create-order', validateRequired(['subscriptionId']), createOrder);
router.post(
  '/verify',
  validateRequired(['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature']),
  verifyPayment
);
router.get('/my', getMyPayments);

export default router;
