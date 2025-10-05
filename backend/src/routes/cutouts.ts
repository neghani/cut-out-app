import { Router } from 'express';
import { cutoutController } from '../controllers/cutoutController';
import { generalLimiter } from '../middleware/rateLimiter';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = Router();

// Apply rate limiting to all cutout routes
router.use(generalLimiter);

// GET /api/cutouts - Get all cutouts with pagination (public)
router.get('/', optionalAuth, cutoutController.getCutouts.bind(cutoutController));

// GET /api/cutouts/search - Search cutouts (public)
router.get('/search', optionalAuth, cutoutController.searchCutouts.bind(cutoutController));

// GET /api/cutouts/:id - Get cutout by ID (public)
router.get('/:id', optionalAuth, cutoutController.getCutoutById.bind(cutoutController));

// POST /api/cutouts - Create new cutout (authenticated)
router.post('/', authenticateToken, cutoutController.createCutout.bind(cutoutController));

// PUT /api/cutouts/:id/engagement - Update cutout engagement (authenticated)
router.put('/:id/engagement', authenticateToken, cutoutController.updateEngagement.bind(cutoutController));

// DELETE /api/cutouts/:id - Delete cutout (authenticated)
router.delete('/:id', authenticateToken, cutoutController.deleteCutout.bind(cutoutController));

export default router;
