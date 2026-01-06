import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth';
import {
  createDevice,
  getUserDevices,
  getDevice,
  updateDevice,
  deleteDevice
} from '../controllers/deviceController';

const router = express.Router();

router.post(
  '/',
  auth,
  [
    body('name', 'Device name is required').trim().notEmpty(),
    body('type', 'Device type is required').trim().notEmpty(),
    body('powerRating', 'Power rating must be a number').isNumeric()
  ],
  createDevice
);

router.get('/', auth, getUserDevices);
router.get('/:id', auth, getDevice);
router.put('/:id', auth, updateDevice);
router.delete('/:id', auth, deleteDevice);

export default router;
