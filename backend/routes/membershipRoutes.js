import { Router } from 'express';
import {
  getActiveMemberships,
  getMembershipById,
} from '../controllers/membershipController.js';

const router = Router();

router.get('/', getActiveMemberships);
router.get('/:id', getMembershipById);

export default router;
