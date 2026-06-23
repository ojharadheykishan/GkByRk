import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { connectDatabase } from './services/database';
import { connectRedis } from './services/redis';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import adminRoutes from './routes/adminRoutes';
import notesRoutes from './routes/notesRoutes';
import quizRoutes from './routes/quizRoutes';
import mockTestRoutes from './routes/mockTestRoutes';
import videoRoutes from './routes/videoRoutes';
import pdfRoutes from './routes/pdfRoutes';
import currentAffairsRoutes from './routes/currentAffairsRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import webhookRoutes from './routes/webhookRoutes';
import { errorHandler } from './middleware/errorHandler';
import { authRateLimiter } from './middleware/rateLimiter';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('combined'));

app.use('/api/auth', authRateLimiter, authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/mock-tests', mockTestRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/pdfs', pdfRoutes);
app.use('/api/current-affairs', currentAffairsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/webhooks', webhookRoutes);

app.use(errorHandler);

async function init() {
  await connectDatabase();
  await connectRedis();
  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

init().catch((error) => {
  console.error('Server startup error:', error);
  process.exit(1);
});
