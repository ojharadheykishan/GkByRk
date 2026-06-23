import { Document, model, Schema } from 'mongoose';

export interface TeacherDocument extends Document {
  user: Schema.Types.ObjectId;
  bio?: string;
  subjects: Schema.Types.ObjectId[];
  expertise: string[];
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

const teacherSchema = new Schema<TeacherDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bio: { type: String },
    subjects: [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
    expertise: [{ type: String }],
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default model<TeacherDocument>('Teacher', teacherSchema);
