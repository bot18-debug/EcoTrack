import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth';
import { register, login, getProfile, updateProfile } from '../controllers/userController';

const router = express.Router();

router.post(
  '/register',
  [
    body('username', 'Username is required').trim().isLength({ min: 3 }),
    body('email', 'Please provide a valid email').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    body('firstname', 'First name is required').trim().notEmpty(),
    body('lastname', 'Last name is required').trim().notEmpty()
  ],
  register
);

router.post(
  '/login',
  [
    body('email', 'Please provide a valid email').isEmail(),
    body('password', 'Password is required').exists()
  ],
  login
);

router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

export default router;
