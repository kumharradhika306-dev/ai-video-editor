import { Router } from 'express';
import { aiHealth } from '../controllers/aiController.js';

// A Router is a mini Express app for a group of related routes.
// It gets mounted in app.js under a prefix.
const router = Router();

router.get('/ai-health', aiHealth);

export default router;