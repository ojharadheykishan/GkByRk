import { Document, model, Schema } from 'mongoose';

export interface SubjectDocument extends Document {
  title: string;
  slug: string;
  category: Schema.Types.ObjectId;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const subjectSchema = new Schema<SubjectDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    description: { type: String },
  },
  { timestamps: true }
);

export default model<SubjectDocument>('Subject', subjectSchema);
