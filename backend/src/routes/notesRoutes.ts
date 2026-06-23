import { Router } from 'express';
import { authenticateUser, authorizeRoles } from '../middleware/authMiddleware';
import { createNote, deleteNote, getNote, getNotes, getRelatedNotes, updateNote } from '../controllers/notesController';

const router = Router();

router.get('/', getNotes);
router.get('/:slug', getNote);
router.get('/:slug/related', getRelatedNotes);
router.post('/', authenticateUser, createNote);
router.put('/:slug', authenticateUser, updateNote);
router.delete('/:slug', authenticateUser, deleteNote);

export default router;
