import { Document, model, Schema } from 'mongoose';

export interface NotificationDocument extends Document {
  user: Schema.Types.ObjectId;
  title: string;
  body: string;
  type: string;
  read: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<NotificationDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    type: { type: String, default: 'info' },
    read: { type: Boolean, default: false },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default model<NotificationDocument>('Notification', notificationSchema);
