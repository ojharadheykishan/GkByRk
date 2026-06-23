import { Document, model, Schema } from 'mongoose';

export interface SubscriptionDocument extends Document {
  user: Schema.Types.ObjectId;
  plan: 'free' | 'premium-monthly' | 'premium-yearly';
  status: 'active' | 'canceled' | 'expired';
  startedAt: Date;
  expiresAt: Date;
  paymentReference?: string;
  createdAt: Date;
  updatedAt: Date;
}

const subscriptionSchema = new Schema<SubscriptionDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    plan: { type: String, enum: ['free', 'premium-monthly', 'premium-yearly'], default: 'free' },
    status: { type: String, enum: ['active', 'canceled', 'expired'], default: 'active' },
    startedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
    paymentReference: { type: String },
  },
  { timestamps: true }
);

export default model<SubscriptionDocument>('Subscription', subscriptionSchema);
