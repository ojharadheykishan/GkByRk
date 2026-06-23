import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import Category from '../models/Category';
import PDF from '../models/PDF';

export const getCurrentAffairs = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: String(query.search) };
  const items = await PDF.find(filter).sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: items });
};

export const createCurrentAffair = async (req: AuthRequest, res: Response) => {
  const payload = req.body;
  const item = await PDF.create(payload);
  res.status(201).json({ success: true, data: item });
};

export const updateCurrentAffair = async (req: AuthRequest, res: Response) => {
  const item = await PDF.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!item) {
    return res.status(404).json({ success: false, message: 'Current affair not found' });
  }
  res.json({ success: true, data: item });
};

export const deleteCurrentAffair = async (req: AuthRequest, res: Response) => {
  const item = await PDF.findOneAndDelete({ slug: req.params.slug });
  if (!item) {
    return res.status(404).json({ success: false, message: 'Current affair not found' });
  }
  res.json({ success: true, message: 'Deleted successfully' });
};

export const getCategories = async (req: Request, res: Response) => {
  const categories = await Category.find().sort({ title: 1 });
  res.json({ success: true, data: categories });
};
