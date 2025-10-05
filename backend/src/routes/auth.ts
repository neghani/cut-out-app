import { Router } from 'express';
import passport from 'passport';
import { authController } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { generalLimiter } from '../middleware/rateLimiter';

const router = Router();

// Apply rate limiting to all auth routes
router.use(generalLimiter);

// Google OAuth routes
router.get('/google', 
  passport.authenticate('google', { 
    scope: ['profile', 'email'] 
  })
);

router.get('/google/callback',
  passport.authenticate('google', { 
    failureRedirect: '/login?error=auth_failed' 
  }),
  authController.googleCallback.bind(authController)
);

// Token management
router.post('/refresh', authController.refreshToken.bind(authController));

// User profile routes (protected)
router.get('/profile', 
  authenticateToken, 
  authController.getProfile.bind(authController)
);

router.put('/profile', 
  authenticateToken, 
  authController.updateProfile.bind(authController)
);

router.post('/logout', 
  authenticateToken, 
  authController.logout.bind(authController)
);

router.delete('/account', 
  authenticateToken, 
  authController.deleteAccount.bind(authController)
);

export default router;
