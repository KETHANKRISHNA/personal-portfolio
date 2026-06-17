import express from 'express';
import { getStats, trackVisitor } from '../controllers/statsController.js';

const router = express.Router();

router.get('/', getStats);
router.post('/visitors', trackVisitor);

export default router;
