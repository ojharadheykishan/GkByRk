import { Document, model, Schema } from 'mongoose';

export interface NoteDocument extends Document {
  title: string;
  slug: string;
  subject: Schema.Types.ObjectId;
  topic: Schema.Types.ObjectId;
  content: string;
  tags: string[];
  attachments: string[];
  author: Schema.Types.ObjectId;
  isPremium: boolean;
  bookmarksCount: number;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<NoteDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subject: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    topic: { type: Schema.Types.ObjectId, ref: 'Topic', required: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    attachments: [{ type: String }],
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isPremium: { type: Boolean, default: false },
    bookmarksCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

noteSchema.index({ title: 'text', content: 'text', tags: 'text' });

export default model<NoteDocument>('Note', noteSchema);
