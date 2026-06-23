import { Document, model, Schema } from 'mongoose';

export interface MockTestDocument extends Document {
  title: string;
  slug: string;
  sections: {
    title: string;
    subject: Schema.Types.ObjectId;
    questions: Schema.Types.ObjectId[];
    durationMinutes: number;
    negativeMarks: number;
  }[];
  totalDurationMinutes: number;
  totalMarks: number;
  difficulty: 'easy' | 'medium' | 'hard';
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const sectionSchema = new Schema(
  {
    title: { type: String, required: true },
    subject: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    questions: [{ type: Schema.Types.ObjectId, ref: 'Question' }],
    durationMinutes: { type: Number, required: true },
    negativeMarks: { type: Number, default: 0 },
  },
  { _id: false }
);

const mockTestSchema = new Schema<MockTestDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sections: [sectionSchema],
    totalDurationMinutes: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

mockTestSchema.index({ title: 'text' });

export default model<MockTestDocument>('MockTest', mockTestSchema);
