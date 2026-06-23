import { Document, model, Schema } from 'mongoose';

export interface AdminDocument extends Document {
  user: Schema.Types.ObjectId;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<AdminDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    permissions: [{ type: String }],
  },
  { timestamps: true }
);

export default model<AdminDocument>('Admin', adminSchema);
