import { Document, model, Schema } from 'mongoose';

export interface BookmarkDocument extends Document {
  user: Schema.Types.ObjectId;
  note?: Schema.Types.ObjectId;
  video?: Schema.Types.ObjectId;
  pdf?: Schema.Types.ObjectId;
  question?: Schema.Types.ObjectId;
  createdAt: Date;
}

const bookmarkSchema = new Schema<BookmarkDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    note: { type: Schema.Types.ObjectId, ref: 'Note' },
    video: { type: Schema.Types.ObjectId, ref: 'Video' },
    pdf: { type: Schema.Types.ObjectId, ref: 'PDF' },
    question: { type: Schema.Types.ObjectId, ref: 'Question' },
  },
  { timestamps: true }
);

export default model<BookmarkDocument>('Bookmark', bookmarkSchema);
