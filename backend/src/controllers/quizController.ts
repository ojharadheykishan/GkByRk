import { Request, Response } from 'express';
import Quiz from '../models/Quiz';
import Question from '../models/Question';
import { AuthRequest } from '../middleware/authMiddleware';

export const getQuizzes = async (req: Request, res: Response) => {
  const query = req.query;
  const filter: any = {};
  if (query.category) filter.category = query.category;
  if (query.search) filter.$text = { $search: String(query.search) };
  const quizzes = await Quiz.find(filter).populate('category').sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, data: quizzes });
};

export const getQuiz = async (req: Request, res: Response) => {
  const quiz = await Quiz.findOne({ slug: req.params.slug }).populate({ path: 'questions', model: Question });
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }
  res.json({ success: true, data: quiz });
};

export const createQuiz = async (req: AuthRequest, res: Response) => {
  const quiz = await Quiz.create(req.body);
  res.status(201).json({ success: true, data: quiz });
};

export const updateQuiz = async (req: AuthRequest, res: Response) => {
  const quiz = await Quiz.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true });
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }
  res.json({ success: true, data: quiz });
};

export const deleteQuiz = async (req: AuthRequest, res: Response) => {
  const quiz = await Quiz.findOneAndDelete({ slug: req.params.slug });
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }
  res.json({ success: true, message: 'Quiz deleted' });
};

export const evaluateQuiz = async (req: AuthRequest, res: Response) => {
  const { answers } = req.body;
  const quiz = await Quiz.findOne({ slug: req.params.slug }).populate('questions');
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }
  const results = quiz.questions.map((question: any) => {
    const selected = answers.find((item: any) => item.questionId === question.id);
    const isCorrect = selected?.selectedOptionIds?.every((id: string) => question.options.find((opt: any) => opt.id === id && opt.correct));
    return {
      questionId: question.id,
      correct: Boolean(isCorrect),
      earnedMarks: isCorrect ? question.marks : -Math.abs(question.negativeMarks),
      explanation: question.explanation,
    };
  });
  const score = results.reduce((sum, item) => sum + item.earnedMarks, 0);
  res.json({ success: true, data: { score, results } });
};
