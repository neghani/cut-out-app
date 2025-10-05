import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { databaseService } from './databaseService';
import { logger } from '../utils/logger';

export interface GoogleProfile {
  id: string;
  displayName: string;
  emails: Array<{ value: string; verified: boolean }>;
  photos: Array<{ value: string }>;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JWTPayload {
  userId: string;
  email: string;
  type: 'access' | 'refresh';
}

class AuthService {
  private readonly JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
  private readonly JWT_EXPIRES_IN = '15m';
  private readonly REFRESH_TOKEN_EXPIRES_IN = '7d';

  async authenticateWithGoogle(profile: GoogleProfile): Promise<{ user: IUser; tokens: AuthTokens }> {
    try {
      logger.info('Authenticating user with Google', { 
        googleId: profile.id, 
        email: profile.emails[0]?.value 
      });

      // Check if user exists
      let user = await databaseService.findUserByGoogleId(profile.id);
      
      if (!user) {
        // Check if user exists with same email
        const email = profile.emails[0]?.value;
        if (email) {
          user = await databaseService.findUserByEmail(email);
          if (user) {
            // Update existing user with Google ID
            user.googleId = profile.id;
            user.profilePicture = profile.photos[0]?.value;
            await user.save();
          }
        }
      }

      if (!user) {
        // Create new user
        const userData = {
          googleId: profile.id,
          email: profile.emails[0]?.value || '',
          name: profile.displayName,
          profilePicture: profile.photos[0]?.value,
          isActive: true,
          preferences: {
            theme: 'auto' as const,
            notifications: true,
            privacy: 'public' as const
          },
          stats: {
            totalGenerations: 0,
            totalLikes: 0,
            totalShares: 0,
            totalViews: 0
          }
        };

        user = await databaseService.createUser(userData);
        logger.info('New user created', { userId: user._id, email: user.email });
      } else {
        // Update existing user's profile picture if needed
        if (profile.photos[0]?.value && user.profilePicture !== profile.photos[0].value) {
          user.profilePicture = profile.photos[0].value;
          await user.save();
        }
      }

      // Generate tokens
      const tokens = await this.generateTokens(user);

      logger.info('User authenticated successfully', { 
        userId: user._id, 
        email: user.email 
      });

      return { user, tokens };
    } catch (error) {
      logger.error('Google authentication failed', error);
      throw new Error('Authentication failed');
    }
  }

  async generateTokens(user: IUser): Promise<AuthTokens> {
    try {
      const accessTokenPayload: JWTPayload = {
        userId: (user._id as any).toString(),
        email: user.email,
        type: 'access'
      };

      const refreshTokenPayload: JWTPayload = {
        userId: (user._id as any).toString(),
        email: user.email,
        type: 'refresh'
      };

      const accessToken = jwt.sign(accessTokenPayload, this.JWT_SECRET, {
        expiresIn: this.JWT_EXPIRES_IN
      });

      const refreshToken = jwt.sign(refreshTokenPayload, this.JWT_SECRET, {
        expiresIn: this.REFRESH_TOKEN_EXPIRES_IN
      });

      return { accessToken, refreshToken };
    } catch (error) {
      logger.error('Token generation failed', error);
      throw new Error('Token generation failed');
    }
  }

  async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
    try {
      const decoded = jwt.verify(refreshToken, this.JWT_SECRET) as JWTPayload;
      
      if (decoded.type !== 'refresh') {
        throw new Error('Invalid token type');
      }

      const user = await User.findById(decoded.userId);
      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      return await this.generateTokens(user);
    } catch (error) {
      logger.error('Token refresh failed', error);
      throw new Error('Token refresh failed');
    }
  }

  async verifyToken(token: string): Promise<JWTPayload> {
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET) as JWTPayload;
      
      if (decoded.type !== 'access') {
        throw new Error('Invalid token type');
      }

      return decoded;
    } catch (error) {
      logger.error('Token verification failed', error);
      throw new Error('Token verification failed');
    }
  }

  async getUserFromToken(token: string): Promise<IUser | null> {
    try {
      const payload = await this.verifyToken(token);
      const user = await User.findById(payload.userId);
      return user;
    } catch (error) {
      logger.error('Failed to get user from token', error);
      return null;
    }
  }

  async logout(userId: string): Promise<void> {
    try {
      // In a more sophisticated setup, you might want to:
      // 1. Add tokens to a blacklist
      // 2. Store refresh tokens in database and invalidate them
      // 3. Use Redis to manage active sessions
      
      logger.info('User logged out', { userId });
    } catch (error) {
      logger.error('Logout failed', error);
      throw new Error('Logout failed');
    }
  }

  async updateUserProfile(userId: string, updates: Partial<IUser>): Promise<IUser | null> {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { $set: updates },
        { new: true }
      );
      
      if (user) {
        logger.info('User profile updated', { userId, updates: Object.keys(updates) });
      }
      
      return user;
    } catch (error) {
      logger.error('Profile update failed', error);
      throw new Error('Profile update failed');
    }
  }

  async deleteUser(userId: string): Promise<boolean> {
    try {
      const result = await User.findByIdAndUpdate(
        userId,
        { isActive: false },
        { new: true }
      );
      
      if (result) {
        logger.info('User deactivated', { userId });
        return true;
      }
      
      return false;
    } catch (error) {
      logger.error('User deletion failed', error);
      throw new Error('User deletion failed');
    }
  }
}

export const authService = new AuthService();
