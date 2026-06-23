import { Request, Response } from 'express';
import User from '../models/User';
import Quiz from '../models/Quiz';
import MockTest from '../models/MockTest';
import Video from '../models/Video';
import PDF from '../models/PDF';

export const getDashboardStats = async (req: Request, res: Response) => {
  const totalUsers = await User.countDocuments();
  const totalVideos = await Video.countDocuments();
  const totalNotes = await PDF.countDocuments();
  const totalQuizzes = await Quiz.countDocuments();
  const totalMockTests = await MockTest.countDocuments();
  res.json({
    success: true,
    data: {
      totalUsers,
      totalVideos,
      totalNotes,
      totalQuizzes,
      totalMockTests,
    },
  });
};

export const getTrafficAnalytics = async (req: Request, res: Response) => {
  res.json({ success: true, data: { activeUsers: 1520, pageViews: 120340, retention: 78 } });
};
