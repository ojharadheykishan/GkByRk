import { Document, model, Schema } from 'mongoose';

export interface PDFDocument extends Document {
  title: string;
  slug: string;
  description?: string;
  fileUrl: string;
  thumbnail?: string;
  category: Schema.Types.ObjectId;
  downloads: number;
  ratings: number[];
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const pdfSchema = new Schema<PDFDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    fileUrl: { type: String, required: true },
    thumbnail: { type: String },
    category: { type: Schema.Types.ObjectId, ref: 'Category' },
    downloads: { type: Number, default: 0 },
    ratings: [{ type: Number }],
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

pdfSchema.index({ title: 'text', description: 'text' });

export default model<PDFDocument>('PDF', pdfSchema);
