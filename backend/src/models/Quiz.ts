import { Document, model, Schema } from 'mongoose';

export interface QuizDocument extends Document {
  title: string;
  slug: string;
  description?: string;
  questions: Schema.Types.ObjectId[];
  timeLimitMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: Schema.Types.ObjectId;
  tags: string[];
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const quizSchema = new Schema<QuizDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    questions: [{ type: Schema.Types.ObjectId, ref: 'Question' }],
    timeLimitMinutes: { type: Number, default: 15 },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    category: { type: Schema.Types.ObjectId, ref: 'Category' },
    tags: [{ type: String }],
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

quizSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default model<QuizDocument>('Quiz', quizSchema);
