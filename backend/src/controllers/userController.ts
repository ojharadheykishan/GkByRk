import { Response } from 'express';
import User from '../models/User';
import { AuthRequest } from '../middleware/authMiddleware';

export const getProfile = async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?.id).select('-password -refreshToken');
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  res.json({ success: true, data: user });
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user?.id, updates, { new: true }).select('-password -refreshToken');
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  res.json({ success: true, data: user });
};
