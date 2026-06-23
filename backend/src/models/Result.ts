import { Document, model, Schema } from 'mongoose';

export interface ResultDocument extends Document {
  user: Schema.Types.ObjectId;
  quiz: Schema.Types.ObjectId;
  mockTest?: Schema.Types.ObjectId;
  score: number;
  percentile: number;
  accuracy: number;
  timeSpentSeconds: number;
  sectionSummary: Record<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

const resultSchema = new Schema<ResultDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    quiz: { type: Schema.Types.ObjectId, ref: 'Quiz' },
    mockTest: { type: Schema.Types.ObjectId, ref: 'MockTest' },
    score: { type: Number, required: true },
    percentile: { type: Number, required: true },
    accuracy: { type: Number, required: true },
    timeSpentSeconds: { type: Number, required: true },
    sectionSummary: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default model<ResultDocument>('Result', resultSchema);
