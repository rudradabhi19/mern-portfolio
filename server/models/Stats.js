import mongoose from 'mongoose';

const statsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    profileLikes: { type: Number, default: 128, min: 0 },
    totalVisits: { type: Number, default: 1042, min: 0 }
  },
  { timestamps: true }
);

export const Stats = mongoose.model('Stats', statsSchema);
