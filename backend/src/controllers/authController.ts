import { Request, Response } from 'express';
import { authService, GoogleProfile } from '../services/authService';
import { logger } from '../utils/logger';

export class AuthController {
  // Google OAuth callback
  async googleCallback(req: Request, res: Response): Promise<void> {
    try {
      const profile = req.user as unknown as GoogleProfile;
      
      if (!profile) {
        res.status(400).json({
          success: false,
          error: 'Google profile not found'
        });
        return;
      }

      const { user, tokens } = await authService.authenticateWithGoogle(profile);

      // In production, you might want to redirect to frontend with tokens
      // For now, we'll return the tokens in the response
      res.json({
        success: true,
        data: {
          user: {
            id: user._id,
            email: user.email,
            name: user.name,
            profilePicture: user.profilePicture,
            preferences: user.preferences,
            stats: user.stats
          },
          tokens
        }
      });
    } catch (error) {
      logger.error('Google OAuth callback failed', error);
      res.status(500).json({
        success: false,
        error: 'Authentication failed'
      });
    }
  }

  // Refresh access token
  async refreshToken(req: Request, res: Response): Promise<void> {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json({
          success: false,
          error: 'Refresh token required'
        });
        return;
      }

      const tokens = await authService.refreshAccessToken(refreshToken);

      res.json({
        success: true,
        data: { tokens }
      });
    } catch (error) {
      logger.error('Token refresh failed', error);
      res.status(401).json({
        success: false,
        error: 'Token refresh failed'
      });
    }
  }

  // Get current user profile
  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      const user = req.user;

      if (!user) {
        res.status(401).json({
          success: false,
          error: 'User not authenticated'
        });
        return;
      }

      res.json({
        success: true,
        data: { user }
      });
    } catch (error) {
      logger.error('Get profile failed', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get profile'
      });
    }
  }

  // Update user profile
  async updateProfile(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const updates = req.body;

      if (!userId) {
        res.status(401).json({
          success: false,
          error: 'User not authenticated'
        });
        return;
      }

      // Remove sensitive fields that shouldn't be updated via this endpoint
      const allowedUpdates = ['name', 'preferences'];
      const filteredUpdates = Object.keys(updates)
        .filter(key => allowedUpdates.includes(key))
        .reduce((obj, key) => {
          obj[key] = updates[key];
          return obj;
        }, {} as any);

      const updatedUser = await authService.updateUserProfile(userId, filteredUpdates);

      if (!updatedUser) {
        res.status(404).json({
          success: false,
          error: 'User not found'
        });
        return;
      }

      res.json({
        success: true,
        data: {
          user: {
            id: updatedUser._id,
            email: updatedUser.email,
            name: updatedUser.name,
            profilePicture: updatedUser.profilePicture,
            preferences: updatedUser.preferences,
            stats: updatedUser.stats
          }
        }
      });
    } catch (error) {
      logger.error('Profile update failed', error);
      res.status(500).json({
        success: false,
        error: 'Profile update failed'
      });
    }
  }

  // Logout user
  async logout(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;

      if (userId) {
        await authService.logout(userId);
      }

      res.json({
        success: true,
        message: 'Logged out successfully'
      });
    } catch (error) {
      logger.error('Logout failed', error);
      res.status(500).json({
        success: false,
        error: 'Logout failed'
      });
    }
  }

  // Delete user account
  async deleteAccount(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;

      if (!userId) {
        res.status(401).json({
          success: false,
          error: 'User not authenticated'
        });
        return;
      }

      const deleted = await authService.deleteUser(userId);

      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'User not found'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Account deleted successfully'
      });
    } catch (error) {
      logger.error('Account deletion failed', error);
      res.status(500).json({
        success: false,
        error: 'Account deletion failed'
      });
    }
  }
}

export const authController = new AuthController();
