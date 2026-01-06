import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Consumption from '../models/Consumption';
import Device from '../models/Device';
import { calculateCarbonEmissions } from '../utils/helpers';
import { validationResult } from 'express-validator';

export const logConsumption = async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { deviceId, energyUsed, duration } = req.body;

    const device = await Device.findById(deviceId);
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }

    const carbonEmissions = calculateCarbonEmissions(energyUsed);

    const consumption = new Consumption({
      deviceId,
      userId: req.userId,
      energyUsed,
      duration,
      carbonEmissions
    });

    await consumption.save();
    res.status(201).json(consumption);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserConsumption = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate, deviceId } = req.query;

    let query: any = { userId: req.userId };

    if (deviceId) {
      query.deviceId = deviceId;
    }

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) {
        query.timestamp.$gte = new Date(startDate as string);
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate as string);
      }
    }

    const consumptions = await Consumption.find(query).sort({ timestamp: -1 });
    res.json(consumptions);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getConsumptionAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    const { period } = req.query; // 'daily', 'weekly', 'monthly'

    const consumptions = await Consumption.find({ userId: req.userId });

    let totalEnergy = 0;
    let totalCarbon = 0;
    const deviceUsage: any = {};

    consumptions.forEach((consumption) => {
      totalEnergy += consumption.energyUsed;
      totalCarbon += consumption.carbonEmissions;

      const deviceId = consumption.deviceId.toString();
      if (!deviceUsage[deviceId]) {
        deviceUsage[deviceId] = { energy: 0, carbon: 0 };
      }
      deviceUsage[deviceId].energy += consumption.energyUsed;
      deviceUsage[deviceId].carbon += consumption.carbonEmissions;
    });

    res.json({
      totalEnergy,
      totalCarbon,
      deviceUsage,
      averageEnergyPerDevice: totalEnergy / Object.keys(deviceUsage).length || 0
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRecommendations = async (req: AuthRequest, res: Response) => {
  try {
    const consumptions = await Consumption.find({ userId: req.userId });
    const recommendations: string[] = [];

    if (consumptions.length === 0) {
      recommendations.push('Start monitoring your devices to receive recommendations.');
      return res.json({ recommendations });
    }

    const totalEnergy = consumptions.reduce((sum, c) => sum + c.energyUsed, 0);
    const avgEnergy = totalEnergy / consumptions.length;

    if (avgEnergy > 10) {
      recommendations.push('High energy consumption detected. Consider turning off devices when not in use.');
    }

    const deviceCounts: any = {};
    consumptions.forEach((consumption) => {
      const deviceId = consumption.deviceId.toString();
      deviceCounts[deviceId] = (deviceCounts[deviceId] || 0) + 1;
    });

    const maxDevice = Object.keys(deviceCounts).reduce((a, b) =>
      deviceCounts[a] > deviceCounts[b] ? a : b
    );

    recommendations.push(`Your most used device is ${maxDevice}. Consider setting usage limits.`);
    recommendations.push('Use smart power strips to eliminate phantom power drain.');
    recommendations.push('Schedule heavy appliance use during off-peak hours.');

    res.json({ recommendations });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
