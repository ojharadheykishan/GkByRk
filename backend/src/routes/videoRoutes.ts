import { Router } from 'express';
import { authenticateUser } from '../middleware/authMiddleware';
import { createVideo, deleteVideo, getVideo, getVideos, updateVideo } from '../controllers/videoController';

const router = Router();

router.get('/', getVideos);
router.get('/:slug', getVideo);
router.post('/', authenticateUser, createVideo);
router.put('/:slug', authenticateUser, updateVideo);
router.delete('/:slug', authenticateUser, deleteVideo);

export default router;
