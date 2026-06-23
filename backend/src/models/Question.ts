import { Document, model, Schema } from 'mongoose';

export interface QuestionDocument extends Document {
  prompt: string;
  options: { label: string; correct: boolean }[];
  explanation?: string;
  topic: Schema.Types.ObjectId;
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
  negativeMarks: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<QuestionDocument>(
  {
    prompt: { type: String, required: true },
    options: [
      {
        label: { type: String, required: true },
        correct: { type: Boolean, default: false },
      },
    ],
    explanation: { type: String },
    topic: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    marks: { type: Number, default: 1 },
    negativeMarks: { type: Number, default: 0 },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

questionSchema.index({ prompt: 'text', tags: 'text' });

export default model<QuestionDocument>('Question', questionSchema);
