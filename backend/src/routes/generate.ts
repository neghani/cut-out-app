import { Router } from 'express';
import { generateImage, generateVariation, analyzeImage, getGenerationStatus } from '../controllers/generateController';
import { generationLimiter } from '../middleware/rateLimiter';

const router = Router();

// Apply rate limiting to all generation routes
router.use(generationLimiter);

// Image generation routes
router.post('/', generateImage);
router.post('/variation', generateVariation);
router.post('/analyze', analyzeImage);
router.get('/status/:generationId', getGenerationStatus);

export default router;

