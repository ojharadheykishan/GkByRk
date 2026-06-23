import { Router } from 'express';
import { getDashboardStats, getTrafficAnalytics } from '../controllers/analyticsController';

const router = Router();

router.get('/dashboard', getDashboardStats);
router.get('/traffic', getTrafficAnalytics);

export default router;
