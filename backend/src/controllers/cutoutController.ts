import { Request, Response } from 'express';
import { databaseService } from '../services/databaseService';
import { cloudinaryService } from '../services/cloudinaryService';
import { logger } from '../utils/logger';

export class CutoutController {
  // Get all cutouts with pagination
  async getCutouts(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const userId = req.query.userId as string;
      const isPublic = req.query.isPublic !== 'false';

      const result = await databaseService.getCutouts(page, limit, userId, isPublic);

      res.json({
        success: true,
        data: result.cutouts,
        pagination: {
          page,
          limit,
          total: result.total,
          pages: result.pages
        }
      });
    } catch (error) {
      logger.error('Failed to get cutouts', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get cutouts'
      });
    }
  }

  // Get cutout by ID
  async getCutoutById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({
          success: false,
          error: 'Cutout ID is required'
        });
        return;
      }
      const cutout = await databaseService.getCutoutById(id);

      if (!cutout) {
        res.status(404).json({
          success: false,
          error: 'Cutout not found'
        });
        return;
      }

      // Increment view count
      await databaseService.updateCutoutEngagement(id, 'views', true);

      res.json({
        success: true,
        data: cutout
      });
    } catch (error) {
      logger.error('Failed to get cutout by ID', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get cutout'
      });
    }
  }

  // Create new cutout
  async createCutout(req: Request, res: Response): Promise<void> {
    try {
      const { title, prompt, baseImageUrl, quality = 'standard' } = req.body;
      const userId = (req as any).user?.id; // This will be set by auth middleware

      if (!userId) {
        res.status(401).json({
          success: false,
          error: 'Authentication required'
        });
        return;
      }

      // For now, we'll use mock data since we don't have real image generation yet
      const mockImageUrl = `https://picsum.photos/512/512?random=${Date.now()}`;
      
      // Upload to Cloudinary
      const uploadResult = await cloudinaryService.uploadImage(mockImageUrl, 'cutouts');

      const cutoutData = {
        userId,
        title,
        prompt,
        baseImageUrl,
        generatedImageUrl: uploadResult.url,
        cloudinaryPublicId: uploadResult.publicId,
        tags: this.extractTagsFromPrompt(prompt),
        isPublic: true,
        engagement: {
          likes: 0,
          shares: 0,
          views: 0,
          comments: 0
        },
        metadata: {
          generationTime: 2000, // Mock time
          model: 'mock-model',
          cost: 0.01,
          imageSize: 1024000,
          quality: quality as 'standard' | 'high'
        }
      };

      const cutout = await databaseService.createCutout(cutoutData);

      // Update user stats
      await databaseService.updateUserStats(userId, { totalGenerations: 1 });

      res.status(201).json({
        success: true,
        data: cutout
      });
    } catch (error) {
      logger.error('Failed to create cutout', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create cutout'
      });
    }
  }

  // Update cutout engagement (like, share, view)
  async updateEngagement(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({
          success: false,
          error: 'Cutout ID is required'
        });
        return;
      }
      const { field, increment = true } = req.body;

      if (!field || !['likes', 'shares', 'views', 'comments'].includes(field)) {
        res.status(400).json({
          success: false,
          error: 'Invalid engagement field'
        });
        return;
      }

      const cutout = await databaseService.updateCutoutEngagement(
        id,
        field as 'likes' | 'shares' | 'views' | 'comments',
        increment
      );

      if (!cutout) {
        res.status(404).json({
          success: false,
          error: 'Cutout not found'
        });
        return;
      }

      res.json({
        success: true,
        data: {
          cutoutId: cutout._id,
          engagement: cutout.engagement
        }
      });
    } catch (error) {
      logger.error('Failed to update engagement', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update engagement'
      });
    }
  }

  // Search cutouts
  async searchCutouts(req: Request, res: Response): Promise<void> {
    try {
      const { q } = req.query;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      if (!q || typeof q !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Search query is required'
        });
        return;
      }

      const result = await databaseService.searchCutouts(q, page, limit);

      res.json({
        success: true,
        data: result.cutouts,
        pagination: {
          page,
          limit,
          total: result.total,
          pages: result.pages
        }
      });
    } catch (error) {
      logger.error('Failed to search cutouts', error);
      res.status(500).json({
        success: false,
        error: 'Failed to search cutouts'
      });
    }
  }

  // Delete cutout
  async deleteCutout(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({
          success: false,
          error: 'Cutout ID is required'
        });
        return;
      }
      const userId = (req as any).user?.id;

      if (!userId) {
        res.status(401).json({
          success: false,
          error: 'Authentication required'
        });
        return;
      }

      const deleted = await databaseService.deleteCutout(id, userId);

      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Cutout not found or not authorized'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Cutout deleted successfully'
      });
    } catch (error) {
      logger.error('Failed to delete cutout', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete cutout'
      });
    }
  }

  // Helper method to extract tags from prompt
  private extractTagsFromPrompt(prompt: string): string[] {
    const commonTags = [
      'futuristic', 'fantasy', 'space', 'ocean', 'forest', 'city', 'nature',
      'abstract', 'minimalist', 'vintage', 'modern', 'colorful', 'dark',
      'bright', 'mystical', 'magical', 'sci-fi', 'steampunk', 'cyberpunk',
      'portrait', 'landscape', 'architecture', 'animals', 'art', 'design'
    ];

    const lowercasePrompt = prompt.toLowerCase();
    return commonTags.filter(tag => 
      lowercasePrompt.includes(tag)
    ).slice(0, 4); // Limit to 4 tags
  }
}

export const cutoutController = new CutoutController();
