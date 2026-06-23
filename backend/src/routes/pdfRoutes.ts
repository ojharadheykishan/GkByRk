import { Router } from 'express';
import { authenticateUser } from '../middleware/authMiddleware';
import { createPDF, deletePDF, getPDF, getPDFs, updatePDF } from '../controllers/pdfController';

const router = Router();

router.get('/', getPDFs);
router.get('/:slug', getPDF);
router.post('/', authenticateUser, createPDF);
router.put('/:slug', authenticateUser, updatePDF);
router.delete('/:slug', authenticateUser, deletePDF);

export default router;
