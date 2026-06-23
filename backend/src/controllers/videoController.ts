import { Request, Response } from 'express';
import Video from '../models/Video';
import { AuthRequest } from '../middleware/authMiddleware';

export const getVideos = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: String(query.search) };
  const videos = await Video.find(filter).sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: videos });
};

export const getVideo = async (req: Request, res: Response) => {
  const video = await Video.findOne({ slug: req.params.slug }).populate('category');
  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }
  video.views += 1;
  await video.save();
  res.json({ success: true, data: video });
};

export const createVideo = async (req: AuthRequest, res: Response) => {
  const video = await Video.create(req.body);
  res.status(201).json({ success: true, data: video });
};

export const updateVideo = async (req: AuthRequest, res: Response) => {
  const video = await Video.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }
  res.json({ success: true, data: video });
};

export const deleteVideo = async (req: AuthRequest, res: Response) => {
  const video = await Video.findOneAndDelete({ slug: req.params.slug });
  if (!video) {
    return res.status(404).json({ success: false, message: 'Video not found' });
  }
  res.json({ success: true, message: 'Video deleted' });
};
