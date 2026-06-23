import { Request, Response } from 'express';
import User from '../models/User';
import Category from '../models/Category';
import Note from '../models/Note';
import Quiz from '../models/Quiz';
import MockTest from '../models/MockTest';
import Video from '../models/Video';
import PDF from '../models/PDF';

const buildSuccess = (res: Response, data: unknown) => res.json({ success: true, data });

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find().select('-password -refreshToken').sort({ createdAt: -1 });
  return buildSuccess(res, users);
};

export const updateUserRole = async (req: Request, res: Response) => {
  const { role } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password -refreshToken');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return buildSuccess(res, user);
};

export const deleteUser = async (req: Request, res: Response) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.json({ success: true, message: 'User deleted successfully' });
};

export const getCategories = async (req: Request, res: Response) => {
  const categories = await Category.find().sort({ title: 1 });
  return buildSuccess(res, categories);
};

export const createCategory = async (req: Request, res: Response) => {
  const category = await Category.create(req.body);
  return res.status(201).json({ success: true, data: category });
};

export const updateCategory = async (req: Request, res: Response) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
  return buildSuccess(res, category);
};

export const deleteCategory = async (req: Request, res: Response) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
  return res.json({ success: true, message: 'Category deleted successfully' });
};

export const getNotes = async (req: Request, res: Response) => {
  const notes = await Note.find().populate('subject topic author').sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, notes);
};

export const createNote = async (req: Request, res: Response) => {
  const note = await Note.create(req.body);
  return res.status(201).json({ success: true, data: note });
};

export const updateNote = async (req: Request, res: Response) => {
  const note = await Note.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!note) return res.status(404).json({ success: false, message: 'Note not found' });
  return buildSuccess(res, note);
};

export const deleteNote = async (req: Request, res: Response) => {
  const note = await Note.findOneAndDelete({ slug: req.params.slug });
  if (!note) return res.status(404).json({ success: false, message: 'Note not found' });
  return res.json({ success: true, message: 'Note deleted successfully' });
};

export const getQuizzes = async (req: Request, res: Response) => {
  const quizzes = await Quiz.find().populate('category').sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, quizzes);
};

export const createQuiz = async (req: Request, res: Response) => {
  const quiz = await Quiz.create(req.body);
  return res.status(201).json({ success: true, data: quiz });
};

export const updateQuiz = async (req: Request, res: Response) => {
  const quiz = await Quiz.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found' });
  return buildSuccess(res, quiz);
};

export const deleteQuiz = async (req: Request, res: Response) => {
  const quiz = await Quiz.findOneAndDelete({ slug: req.params.slug });
  if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found' });
  return res.json({ success: true, message: 'Quiz deleted successfully' });
};

export const getMockTests = async (req: Request, res: Response) => {
  const tests = await MockTest.find().sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, tests);
};

export const createMockTest = async (req: Request, res: Response) => {
  const mockTest = await MockTest.create(req.body);
  return res.status(201).json({ success: true, data: mockTest });
};

export const updateMockTest = async (req: Request, res: Response) => {
  const mockTest = await MockTest.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!mockTest) return res.status(404).json({ success: false, message: 'Mock test not found' });
  return buildSuccess(res, mockTest);
};

export const deleteMockTest = async (req: Request, res: Response) => {
  const mockTest = await MockTest.findOneAndDelete({ slug: req.params.slug });
  if (!mockTest) return res.status(404).json({ success: false, message: 'Mock test not found' });
  return res.json({ success: true, message: 'Mock test deleted successfully' });
};

export const getVideos = async (req: Request, res: Response) => {
  const videos = await Video.find().populate('category').sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, videos);
};

export const createVideo = async (req: Request, res: Response) => {
  const video = await Video.create(req.body);
  return res.status(201).json({ success: true, data: video });
};

export const updateVideo = async (req: Request, res: Response) => {
  const video = await Video.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!video) return res.status(404).json({ success: false, message: 'Video not found' });
  return buildSuccess(res, video);
};

export const deleteVideo = async (req: Request, res: Response) => {
  const video = await Video.findOneAndDelete({ slug: req.params.slug });
  if (!video) return res.status(404).json({ success: true, message: 'Video deleted successfully' });
};

export const getPDFs = async (req: Request, res: Response) => {
  const pdfs = await PDF.find().populate('category').sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, pdfs);
};

export const createPDF = async (req: Request, res: Response) => {
  const pdf = await PDF.create(req.body);
  return res.status(201).json({ success: true, data: pdf });
};

export const updatePDF = async (req: Request, res: Response) => {
  const pdf = await PDF.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!pdf) return res.status(404).json({ success: false, message: 'PDF not found' });
  return buildSuccess(res, pdf);
};

export const deletePDF = async (req: Request, res: Response) => {
  const pdf = await PDF.findOneAndDelete({ slug: req.params.slug });
  if (!pdf) return res.status(404).json({ success: true, message: 'PDF deleted successfully' });
};

export const getCurrentAffairs = async (req: Request, res: Response) => {
  const affairs = await PDF.find({ tags: 'current-affairs' }).populate('category').sort({ createdAt: -1 }).limit(100);
  return buildSuccess(res, affairs);
};

export const createCurrentAffair = async (req: Request, res: Response) => {
  const payload = { ...req.body, tags: [...(req.body.tags || []), 'current-affairs'] };
  const item = await PDF.create(payload);
  return res.status(201).json({ success: true, data: item });
};

export const updateCurrentAffair = async (req: Request, res: Response) => {
  const item = await PDF.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Current affair not found' });
  return buildSuccess(res, item);
};

export const deleteCurrentAffair = async (req: Request, res: Response) => {
  const item = await PDF.findOneAndDelete({ slug: req.params.slug, tags: 'current-affairs' });
  if (!item) return res.status(404).json({ success: false, message: 'Current affair not found' });
  return res.json({ success: true, message: 'Current affair deleted successfully' });
};

export const getStats = async (req: Request, res: Response) => {
  const users = await User.countDocuments();
  const notes = await Note.countDocuments();
  const quizzes = await Quiz.countDocuments();
  const mockTests = await MockTest.countDocuments();
  const videos = await Video.countDocuments();
  const pdfs = await PDF.countDocuments();
  return buildSuccess(res, { users, notes, quizzes, mockTests, videos, pdfs });
};
