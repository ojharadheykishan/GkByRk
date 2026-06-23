import { Router } from 'express';
import { authenticateUser } from '../middleware/authMiddleware';
import { createQuiz, deleteQuiz, evaluateQuiz, getQuiz, getQuizzes, updateQuiz } from '../controllers/quizController';

const router = Router();

router.get('/', getQuizzes);
router.get('/:slug', getQuiz);
router.post('/', authenticateUser, createQuiz);
router.put('/:slug', authenticateUser, updateQuiz);
router.delete('/:slug', authenticateUser, deleteQuiz);
router.post('/:slug/evaluate', authenticateUser, evaluateQuiz);

export default router;
