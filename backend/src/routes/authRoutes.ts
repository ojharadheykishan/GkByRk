import { Router } from 'express';
import { login, register, refreshToken, forgotPassword, logout } from '../controllers/authController';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/forgot-password', forgotPassword);
router.post('/logout', logout);

export default router;
