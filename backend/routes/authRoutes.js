import { Router } from 'express';
import {
  getMe,
  login,
  logout,
  register,
  updateProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validateRequired } from '../middleware/validateRequest.js';

const router = Router();

router.post(
  '/register',
  validateRequired(['name', 'email', 'phone', 'password']),
  register
);
router.post('/login', validateRequired(['email', 'password']), login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.patch('/profile', protect, validateRequired(['name', 'phone']), updateProfile);

export default router;
