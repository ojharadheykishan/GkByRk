import { Router } from 'express';
import { authenticateUser } from '../middleware/authMiddleware';
import { createMockTest, deleteMockTest, getMockTest, getMockTests, submitMockTest, updateMockTest } from '../controllers/mockTestController';

const router = Router();

router.get('/', getMockTests);
router.get('/:slug', getMockTest);
router.post('/', authenticateUser, createMockTest);
router.put('/:slug', authenticateUser, updateMockTest);
router.delete('/:slug', authenticateUser, deleteMockTest);
router.post('/:slug/submit', authenticateUser, submitMockTest);

export default router;
