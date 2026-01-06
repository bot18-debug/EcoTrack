import mongoose, { Schema, Document } from 'mongoose';

export interface IConsumption extends Document {
  deviceId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  energyUsed: number; // in kWh
  duration: number; // in minutes
  timestamp: Date;
  carbonEmissions: number; // in kg CO2
}

const consumptionSchema = new Schema<IConsumption>(
  {
    deviceId: { type: Schema.Types.ObjectId, ref: 'Device', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    energyUsed: { type: Number, required: true }, // kWh
    duration: { type: Number, required: true }, // minutes
    timestamp: { type: Date, default: Date.now },
    carbonEmissions: { type: Number, required: true } // kg CO2
  },
  { timestamps: false }
);

// Indexes for efficient querying
consumptionSchema.index({ userId: 1, timestamp: -1 });
consumptionSchema.index({ deviceId: 1 });

export default mongoose.model<IConsumption>('Consumption', consumptionSchema);
