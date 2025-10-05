import { User, IUser } from '../models/User';
import { Cutout, ICutout } from '../models/Cutout';
import { Generation, IGeneration } from '../models/Generation';
import { logger } from '../utils/logger';

class DatabaseService {
  // User operations
  async createUser(userData: Partial<IUser>): Promise<IUser> {
    try {
      const user = new User(userData);
      await user.save();
      logger.info('User created successfully', { userId: user._id, email: user.email });
      return user;
    } catch (error) {
      logger.error('Failed to create user', error);
      throw error;
    }
  }

  async findUserByGoogleId(googleId: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ googleId });
      return user;
    } catch (error) {
      logger.error('Failed to find user by Google ID', error);
      throw error;
    }
  }

  async findUserByEmail(email: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      return user;
    } catch (error) {
      logger.error('Failed to find user by email', error);
      throw error;
    }
  }

  async updateUserStats(userId: string, stats: Partial<IUser['stats']>): Promise<IUser | null> {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { $inc: stats },
        { new: true }
      );
      return user;
    } catch (error) {
      logger.error('Failed to update user stats', error);
      throw error;
    }
  }

  // Cutout operations
  async createCutout(cutoutData: Partial<ICutout>): Promise<ICutout> {
    try {
      const cutout = new Cutout(cutoutData);
      await cutout.save();
      logger.info('Cutout created successfully', { cutoutId: cutout._id, userId: cutout.userId });
      return cutout;
    } catch (error) {
      logger.error('Failed to create cutout', error);
      throw error;
    }
  }

  async getCutouts(
    page: number = 1,
    limit: number = 10,
    userId?: string,
    isPublic: boolean = true
  ): Promise<{ cutouts: ICutout[]; total: number; pages: number }> {
    try {
      const query: any = { isPublic };
      if (userId) {
        query.userId = userId;
      }

      const skip = (page - 1) * limit;
      
      const [cutouts, total] = await Promise.all([
        Cutout.find(query)
          .populate('user', 'name profilePicture')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Cutout.countDocuments(query)
      ]);

      return {
        cutouts,
        total,
        pages: Math.ceil(total / limit)
      };
    } catch (error) {
      logger.error('Failed to get cutouts', error);
      throw error;
    }
  }

  async getCutoutById(cutoutId: string): Promise<ICutout | null> {
    try {
      const cutout = await Cutout.findById(cutoutId).populate('user', 'name profilePicture');
      return cutout;
    } catch (error) {
      logger.error('Failed to get cutout by ID', error);
      throw error;
    }
  }

  async updateCutoutEngagement(
    cutoutId: string,
    field: 'likes' | 'shares' | 'views' | 'comments',
    increment: boolean = true
  ): Promise<ICutout | null> {
    try {
      const cutout = await Cutout.findById(cutoutId);
      if (!cutout) return null;

      if (increment) {
        cutout.engagement[field] += 1;
        await cutout.save();
      } else {
        cutout.engagement[field] = Math.max(0, cutout.engagement[field] - 1);
        await cutout.save();
      }

      return cutout;
    } catch (error) {
      logger.error('Failed to update cutout engagement', error);
      throw error;
    }
  }

  async searchCutouts(query: string, page: number = 1, limit: number = 10): Promise<{ cutouts: ICutout[]; total: number; pages: number }> {
    try {
      const skip = (page - 1) * limit;
      
      const [cutouts, total] = await Promise.all([
        Cutout.find(
          { 
            $text: { $search: query },
            isPublic: true 
          },
          { score: { $meta: 'textScore' } }
        )
          .populate('user', 'name profilePicture')
          .sort({ score: { $meta: 'textScore' }, createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Cutout.countDocuments({ 
          $text: { $search: query },
          isPublic: true 
        })
      ]);

      return {
        cutouts,
        total,
        pages: Math.ceil(total / limit)
      };
    } catch (error) {
      logger.error('Failed to search cutouts', error);
      throw error;
    }
  }

  async deleteCutout(cutoutId: string, userId: string): Promise<boolean> {
    try {
      const result = await Cutout.findOneAndDelete({ 
        _id: cutoutId, 
        userId 
      });
      return !!result;
    } catch (error) {
      logger.error('Failed to delete cutout', error);
      throw error;
    }
  }

  // Generation operations
  async createGeneration(generationData: Partial<IGeneration>): Promise<IGeneration> {
    try {
      const generation = new Generation(generationData);
      await generation.save();
      logger.info('Generation created successfully', { generationId: generation._id, userId: generation.userId });
      return generation;
    } catch (error) {
      logger.error('Failed to create generation', error);
      throw error;
    }
  }

  async updateGenerationStatus(
    generationId: string,
    status: 'pending' | 'completed' | 'failed',
    error?: string
  ): Promise<IGeneration | null> {
    try {
      const updateData: any = { status };
      if (error) updateData.error = error;

      const generation = await Generation.findByIdAndUpdate(
        generationId,
        updateData,
        { new: true }
      );
      return generation;
    } catch (error) {
      logger.error('Failed to update generation status', error);
      throw error;
    }
  }

  async getUserGenerations(
    userId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<{ generations: IGeneration[]; total: number; pages: number }> {
    try {
      const skip = (page - 1) * limit;
      
      const [generations, total] = await Promise.all([
        Generation.find({ userId })
          .populate('cutoutId')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Generation.countDocuments({ userId })
      ]);

      return {
        generations,
        total,
        pages: Math.ceil(total / limit)
      };
    } catch (error) {
      logger.error('Failed to get user generations', error);
      throw error;
    }
  }

  async getUserStats(userId: string): Promise<any> {
    try {
      const stats = await Generation.aggregate([
        { $match: { userId } },
        {
          $group: {
            _id: null,
            totalGenerations: { $sum: 1 },
            totalCost: { $sum: '$cost' },
            completedGenerations: {
              $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
            },
            failedGenerations: {
              $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
            },
            averageGenerationTime: { $avg: '$metadata.generationTime' }
          }
        }
      ]);
      return stats[0] || {
        totalGenerations: 0,
        totalCost: 0,
        completedGenerations: 0,
        failedGenerations: 0,
        averageGenerationTime: 0
      };
    } catch (error) {
      logger.error('Failed to get user stats', error);
      throw error;
    }
  }

  // Health check
  async isConnected(): Promise<boolean> {
    try {
      const mongoose = require('mongoose');
      return mongoose.connection.readyState === 1;
    } catch (error) {
      return false;
    }
  }
}

export const databaseService = new DatabaseService();
