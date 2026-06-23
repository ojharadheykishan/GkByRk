import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/userController';
import { authenticateUser } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticateUser);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

export default router;
