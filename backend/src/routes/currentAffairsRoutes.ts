import { Router } from 'express';
import { authenticateUser } from '../middleware/authMiddleware';
import { createCurrentAffair, deleteCurrentAffair, getCategories, getCurrentAffairs, updateCurrentAffair } from '../controllers/currentAffairsController';

const router = Router();

router.get('/', getCurrentAffairs);
router.get('/categories', getCategories);
router.post('/', authenticateUser, createCurrentAffair);
router.put('/:slug', authenticateUser, updateCurrentAffair);
router.delete('/:slug', authenticateUser, deleteCurrentAffair);

export default router;
