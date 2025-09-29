import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';
import { logger } from '../utils/logger';

// General API rate limiter
export const generalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: {
      type: 'RateLimitError',
      message: 'Too many requests from this IP, please try again later',
      code: '429'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn('Rate limit exceeded', {
      ip: req.ip,
      url: req.url,
      method: req.method,
      userAgent: req.get('User-Agent')
    });
    
    res.status(429).json({
      success: false,
      error: {
        type: 'RateLimitError',
        message: 'Too many requests from this IP, please try again later',
        code: '429'
      }
    });
  }
});

// Image generation rate limiter (more restrictive)
export const generationLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 10 image generations per minute
  message: {
    success: false,
    error: {
      type: 'RateLimitError',
      message: 'Too many image generation requests, please try again later',
      code: '429'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn('Image generation rate limit exceeded', {
      ip: req.ip,
      url: req.url,
      method: req.method,
      userAgent: req.get('User-Agent')
    });
    
    res.status(429).json({
      success: false,
      error: {
        type: 'RateLimitError',
        message: 'Too many image generation requests, please try again later',
        code: '429'
      }
    });
  }
});

// Authentication rate limiter (very restrictive)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 auth attempts per 15 minutes
  message: {
    success: false,
    error: {
      type: 'RateLimitError',
      message: 'Too many authentication attempts, please try again later',
      code: '429'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    logger.warn('Authentication rate limit exceeded', {
      ip: req.ip,
      url: req.url,
      method: req.method,
      userAgent: req.get('User-Agent')
    });
    
    res.status(429).json({
      success: false,
      error: {
        type: 'RateLimitError',
        message: 'Too many authentication attempts, please try again later',
        code: '429'
      }
    });
  }
});

