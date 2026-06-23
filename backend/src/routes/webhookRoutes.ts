import { Router } from 'express';

const router = Router();

router.post('/payment', (req, res) => {
  res.json({ success: true, received: true });
});

export default router;
