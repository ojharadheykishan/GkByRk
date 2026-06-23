import { Document, model, Schema } from 'mongoose';

export interface VideoDocument extends Document {
  title: string;
  slug: string;
  description?: string;
  thumbnail?: string;
  durationSeconds: number;
  videoUrl: string;
  source: 'upload' | 'youtube';
  playlistId?: string;
  tags: string[];
  category: Schema.Types.ObjectId;
  views: number;
  likes: number;
  isPremium: boolean;
  subtitles?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const videoSchema = new Schema<VideoDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    thumbnail: { type: String },
    durationSeconds: { type: Number, default: 0 },
    videoUrl: { type: String, required: true },
    source: { type: String, enum: ['upload', 'youtube'], default: 'upload' },
    playlistId: { type: String },
    tags: [{ type: String }],
    category: { type: Schema.Types.ObjectId, ref: 'Category' },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    isPremium: { type: Boolean, default: false },
    subtitles: [{ type: String }],
  },
  { timestamps: true }
);

videoSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default model<VideoDocument>('Video', videoSchema);
