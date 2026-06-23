import { Document, model, Schema } from 'mongoose';

export interface ReportDocument extends Document {
  user: Schema.Types.ObjectId;
  type: string;
  payload: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const reportSchema = new Schema<ReportDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    payload: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default model<ReportDocument>('Report', reportSchema);
