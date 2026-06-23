import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middleware/authMiddleware';
import {
  createCategory,
  createCurrentAffair,
  createMockTest,
  createNote,
  createPDF,
  createQuiz,
  createVideo,
  deleteCategory,
  deleteCurrentAffair,
  deleteMockTest,
  deleteNote,
  deletePDF,
  deleteQuiz,
  deleteUser,
  deleteVideo,
  getCategories,
  getCurrentAffairs,
  getMockTests,
  getNotes,
  getPDFs,
  getQuizzes,
  getStats,
  getUsers,
  getVideos,
  updateCategory,
  updateCurrentAffair,
  updateMockTest,
  updateNote,
  updatePDF,
  updateQuiz,
  updateUserRole,
  updateVideo,
} from '../controllers/adminController';

const router = Router();

router.use(authenticateUser, authorizeRoles(['admin']));

router.get('/status', (req, res) => res.json({ success: true, message: 'Admin access granted' }));
router.get('/stats', getStats);

router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

router.get('/categories', getCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

router.get('/notes', getNotes);
router.post('/notes', createNote);
router.put('/notes/:slug', updateNote);
router.delete('/notes/:slug', deleteNote);

router.get('/quizzes', getQuizzes);
router.post('/quizzes', createQuiz);
router.put('/quizzes/:slug', updateQuiz);
router.delete('/quizzes/:slug', deleteQuiz);

router.get('/mock-tests', getMockTests);
router.post('/mock-tests', createMockTest);
router.put('/mock-tests/:slug', updateMockTest);
router.delete('/mock-tests/:slug', deleteMockTest);

router.get('/videos', getVideos);
router.post('/videos', createVideo);
router.put('/videos/:slug', updateVideo);
router.delete('/videos/:slug', deleteVideo);

router.get('/pdfs', getPDFs);
router.post('/pdfs', createPDF);
router.put('/pdfs/:slug', updatePDF);
router.delete('/pdfs/:slug', deletePDF);

router.get('/current-affairs', getCurrentAffairs);
router.post('/current-affairs', createCurrentAffair);
router.put('/current-affairs/:slug', updateCurrentAffair);
router.delete('/current-affairs/:slug', deleteCurrentAffair);

export default router;
