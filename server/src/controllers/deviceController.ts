import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Device from '../models/Device';
import { validationResult } from 'express-validator';

export const createDevice = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, type, powerRating } = req.body;
    
    const device = new Device({
      userId: req.userId,
      name,
      type,
      powerRating,
      status: 'off'
    });

    await device.save();
    res.status(201).json(device);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserDevices = async (req: AuthRequest, res: Response) => {
  try {
    const devices = await Device.find({ userId: req.userId });
    res.json(devices);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getDevice = async (req: AuthRequest, res: Response) => {
  try {
    const device = await Device.findById(req.params.id);
    
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }

    if (device.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(device);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateDevice = async (req: AuthRequest, res: Response) => {
  try {
    let device = await Device.findById(req.params.id);

    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }

    if (device.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, type, powerRating, status } = req.body;
    if (name) device.name = name;
    if (type) device.type = type;
    if (powerRating) device.powerRating = powerRating;
    if (status) device.status = status;

    await device.save();
    res.json(device);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteDevice = async (req: AuthRequest, res: Response) => {
  try {
    const device = await Device.findById(req.params.id);

    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }

    if (device.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Device.findByIdAndRemove(req.params.id);
    res.json({ message: 'Device removed' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
