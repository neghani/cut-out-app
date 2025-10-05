import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { GoogleProfile } from '../services/authService';
import { logger } from '../utils/logger';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  logger.warn('Google OAuth credentials not found, authentication will be disabled');
}

// Configure Google OAuth strategy
if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      logger.info('Google OAuth profile received', { 
        googleId: profile.id, 
        email: profile.emails?.[0]?.value 
      });

      // Transform Google profile to our format
      const googleProfile: GoogleProfile = {
        id: profile.id,
        displayName: profile.displayName,
        emails: profile.emails || [],
        photos: profile.photos || []
      };

      return done(null, googleProfile);
    } catch (error) {
      logger.error('Google OAuth strategy error', error);
      return done(error, false);
    }
  }));
} else {
  // Mock strategy for development
  passport.use('google', new GoogleStrategy({
    clientID: 'mock-client-id',
    clientSecret: 'mock-client-secret',
    callbackURL: '/api/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    // Return mock profile for development
    const mockProfile: GoogleProfile = {
      id: 'mock-google-id-123',
      displayName: 'Test User',
      emails: [{ value: 'test@example.com', verified: true }],
      photos: [{ value: 'https://via.placeholder.com/150' }]
    };
    
    logger.info('Using mock Google profile for development');
    return done(null, mockProfile);
  }));
}

// Serialize user for session
passport.serializeUser((user: any, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((user: any, done) => {
  done(null, user);
});

export default passport;
