import { Document, model, Schema } from 'mongoose';

export interface UserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
  isEmailVerified: boolean;
  provider?: string;
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
    avatar: { type: String },
    isEmailVerified: { type: Boolean, default: false },
    provider: { type: String, default: 'local' },
    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

export default model<UserDocument>('User', userSchema);
