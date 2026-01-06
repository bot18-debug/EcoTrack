import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth';
import {
  logConsumption,
  getUserConsumption,
  getConsumptionAnalytics,
  getRecommendations
} from '../controllers/consumptionController';

const router = express.Router();

router.post(
  '/log',
  auth,
  [
    body('deviceId', 'Device ID is required').notEmpty(),
    body('energyUsed', 'Energy used must be a number').isNumeric(),
    body('duration', 'Duration must be a number').isNumeric()
  ],
  logConsumption
);

router.get('/', auth, getUserConsumption);
router.get('/analytics', auth, getConsumptionAnalytics);
router.get('/recommendations', auth, getRecommendations);

export default router;
