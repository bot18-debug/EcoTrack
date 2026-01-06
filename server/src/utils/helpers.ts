import jwt from 'jsonwebtoken';

export const generateToken = (userId: string): string => {
  const secret = (process.env.JWT_SECRET || 'secret') as string;
  
  return jwt.sign(
    { userId },
    secret,
    { expiresIn: (process.env.JWT_EXPIRE || '7d') as any }
  );
};

// Carbon emissions factor: kg CO2 per kWh
export const CARBON_FACTOR = 0.233; // Average for most regions

export const calculateCarbonEmissions = (energyKwh: number): number => {
  return energyKwh * CARBON_FACTOR;
};
