import { Request, Response } from 'express';
import MockTest from '../models/MockTest';
import Question from '../models/Question';
import { AuthRequest } from '../middleware/authMiddleware';

export const getMockTests = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.search) filter.$text = { $search: String(query.search) };
  const mockTests = await MockTest.find(filter).sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: mockTests });
};

export const getMockTest = async (req: Request, res: Response) => {
  const mockTest = await MockTest.findOne({ slug: req.params.slug }).populate({ path: 'sections.questions', model: Question });
  if (!mockTest) {
    return res.status(404).json({ success: false, message: 'Mock test not found' });
  }
  res.json({ success: true, data: mockTest });
};

export const createMockTest = async (req: AuthRequest, res: Response) => {
  const mockTest = await MockTest.create(req.body);
  res.status(201).json({ success: true, data: mockTest });
};

export const updateMockTest = async (req: AuthRequest, res: Response) => {
  const mockTest = await MockTest.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!mockTest) {
    return res.status(404).json({ success: false, message: 'Mock test not found' });
  }
  res.json({ success: true, data: mockTest });
};

export const deleteMockTest = async (req: AuthRequest, res: Response) => {
  const mockTest = await MockTest.findOneAndDelete({ slug: req.params.slug });
  if (!mockTest) {
    return res.status(404).json({ success: false, message: 'Mock test not found' });
  }
  res.json({ success: true, message: 'Mock test deleted' });
};

export const submitMockTest = async (req: AuthRequest, res: Response) => {
  const { answers } = req.body;
  const mockTest = await MockTest.findOne({ slug: req.params.slug }).populate({ path: 'sections.questions', model: Question });
  if (!mockTest) {
    return res.status(404).json({ success: false, message: 'Mock test not found' });
  }
  let score = 0;
  const sectionResults = mockTest.sections.map((section) => {
    const sectionScore = section.questions.reduce((sum, question: any) => {
      const answerEntry = answers.find((item: any) => item.questionId === question.id);
      const isCorrect = answerEntry?.selectedOptionIds?.every((id: string) => question.options.find((opt: any) => opt.id === id && opt.correct));
      const earned = isCorrect ? question.marks : -Math.abs(question.negativeMarks);
      return sum + earned;
    }, 0);
    score += sectionScore;
    return { title: section.title, score: sectionScore };
  });
  const percentile = Math.max(0, Math.min(100, 80 + score / (mockTest.totalMarks || 1) * 20));
  res.json({ success: true, data: { score, percentile, sectionResults } });
};
