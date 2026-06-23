import { Document, model, Schema } from 'mongoose';

export interface AchievementDocument extends Document {
  user: Schema.Types.ObjectId;
  title: string;
  description: string;
  badgeIcon?: string;
  unlockedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const achievementSchema = new Schema<AchievementDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    badgeIcon: { type: String },
    unlockedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default model<AchievementDocument>('Achievement', achievementSchema);
