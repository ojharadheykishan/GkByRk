import { Request, Response } from 'express';
import Note from '../models/Note';
import Topic from '../models/Topic';
import Subject from '../models/Subject';
import { AuthRequest } from '../middleware/authMiddleware';

export const getNotes = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.subject) filter.subject = query.subject;
  if (query.topic) filter.topic = query.topic;
  if (query.category) filter.tags = query.category;
  if (query.search) filter.$text = { $search: String(query.search) };
  const notes = await Note.find(filter).populate('subject topic author').sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: notes });
};

export const getNote = async (req: Request, res: Response) => {
  const note = await Note.findOne({ slug: req.params.slug }).populate('subject topic author');
  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }
  note.views += 1;
  await note.save();
  res.json({ success: true, data: note });
};

export const createNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.create({
    ...req.body,
    author: req.user?.id,
  });
  res.status(201).json({ success: true, data: note });
};

export const updateNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }
  res.json({ success: true, data: note });
};

export const deleteNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findOneAndDelete({ slug: req.params.slug });
  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }
  res.json({ success: true, message: 'Note deleted' });
};

export const getRelatedNotes = async (req: Request, res: Response) => {
  const note = await Note.findOne({ slug: req.params.slug });
  if (!note) {
    return res.status(404).json({ success: false, message: 'Note not found' });
  }
  const related = await Note.find({ topic: note.topic, _id: { $ne: note._id } }).limit(6);
  res.json({ success: true, data: related });
};
