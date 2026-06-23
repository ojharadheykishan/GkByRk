import { Document, model, Schema } from 'mongoose';

export interface TopicDocument extends Document {
  title: string;
  slug: string;
  subject: Schema.Types.ObjectId;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const topicSchema = new Schema<TopicDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subject: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export default model<TopicDocument>('Topic', topicSchema);
