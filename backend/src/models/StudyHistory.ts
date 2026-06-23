import { Document, model, Schema } from 'mongoose';

export interface StudyHistoryDocument extends Document {
  user: Schema.Types.ObjectId;
  subject: Schema.Types.ObjectId;
  minutesSpent: number;
  activityType: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const studyHistorySchema = new Schema<StudyHistoryDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
    minutesSpent: { type: Number, default: 0 },
    activityType: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default model<StudyHistoryDocument>('StudyHistory', studyHistorySchema);
