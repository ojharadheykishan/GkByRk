import { Document, model, Schema } from 'mongoose';

export interface CategoryDocument extends Document {
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<CategoryDocument>(
  {
    title: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    icon: { type: String },
  },
  { timestamps: true }
);

export default model<CategoryDocument>('Category', categorySchema);
