import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { sendVerificationEmail, sendResetPasswordEmail } from '../services/emailService';

const createToken = (userId: string) => {
  const secret = process.env.JWT_SECRET || '';
  return jwt.sign({ userId }, secret, { expiresIn: '15m' });
};

const createRefreshToken = (userId: string) => {
  const secret = process.env.JWT_REFRESH_SECRET || '';
  return jwt.sign({ userId }, secret, { expiresIn: '30d' });
};

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(422).json({ success: false, message: 'Email already exists' });
  }
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed });
  const accessToken = createToken(user.id);
  const refreshToken = createRefreshToken(user.id);
  user.refreshToken = refreshToken;
  await user.save();
  await sendVerificationEmail(user.email, user.name);
  res.status(201).json({ success: true, data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken } });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password +refreshToken');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  const accessToken = createToken(user.id);
  const refreshToken = createRefreshToken(user.id);
  user.refreshToken = refreshToken;
  await user.save();
  res.json({ success: true, data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken } });
};

export const refreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json({ success: false, message: 'Refresh token required' });
  }
  const secret = process.env.JWT_REFRESH_SECRET || '';
  try {
    const payload = jwt.verify(refreshToken, secret) as { userId: string };
    const user = await User.findById(payload.userId).select('+refreshToken');
    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ success: false, message: 'Invalid refresh token' });
    }
    const newAccessToken = createToken(user.id);
    const newRefreshToken = createRefreshToken(user.id);
    user.refreshToken = newRefreshToken;
    await user.save();
    return res.json({ success: true, data: { accessToken: newAccessToken, refreshToken: newRefreshToken } });
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid refresh token' });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  await sendResetPasswordEmail(user.email, user.name);
  return res.json({ success: true, message: 'Password reset email sent' });
};

export const logout = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (refreshToken) {
    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = undefined;
      await user.save();
    }
  }
  res.json({ success: true, message: 'Logged out successfully' });
};
