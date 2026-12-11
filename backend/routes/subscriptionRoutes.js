import { Router } from 'express';
import {
  createSubscription,
  getMySubscriptions,
} from '../controllers/subscriptionController.js';
import { protect } from '../middleware/auth.js';
import { validateRequired } from '../middleware/validateRequest.js';

const router = Router();

router.use(protect);

router.post('/', validateRequired(['membershipId']), createSubscription);
router.get('/my', getMySubscriptions);

export default router;
