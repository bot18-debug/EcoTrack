import mongoose, { Schema, Document } from 'mongoose';

export interface IDevice extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  type: string; // e.g., 'refrigerator', 'washing_machine', 'air_conditioner'
  powerRating: number; // in watts
  status: 'on' | 'off';
  createdAt: Date;
  updatedAt: Date;
}

const deviceSchema = new Schema<IDevice>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    powerRating: { type: Number, required: true }, // watts
    status: { type: String, enum: ['on', 'off'], default: 'off' }
  },
  { timestamps: true }
);

// Index for efficient querying
deviceSchema.index({ userId: 1 });

export default mongoose.model<IDevice>('Device', deviceSchema);
