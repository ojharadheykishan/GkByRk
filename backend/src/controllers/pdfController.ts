import { Request, Response } from 'express';
import PDF from '../models/PDF';
import { AuthRequest } from '../middleware/authMiddleware';

export const getPDFs = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: String(query.search) };
  const pdfs = await PDF.find(filter).sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: pdfs });
};

export const getPDF = async (req: Request, res: Response) => {
  const pdf = await PDF.findOne({ slug: req.params.slug }).populate('category');
  if (!pdf) {
    return res.status(404).json({ success: false, message: 'PDF not found' });
  }
  pdf.downloads += 1;
  await pdf.save();
  res.json({ success: true, data: pdf });
};

export const createPDF = async (req: AuthRequest, res: Response) => {
  const pdf = await PDF.create(req.body);
  res.status(201).json({ success: true, data: pdf });
};

export const updatePDF = async (req: AuthRequest, res: Response) => {
  const pdf = await PDF.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!pdf) {
    return res.status(404).json({ success: false, message: 'PDF not found' });
  }
  res.json({ success: true, data: pdf });
};

export const deletePDF = async (req: AuthRequest, res: Response) => {
  const pdf = await PDF.findOneAndDelete({ slug: req.params.slug });
  if (!pdf) {
    return res.status(404).json({ success: false, message: 'PDF not found' });
  }
  res.json({ success: true, message: 'PDF deleted' });
};
