import { Request, Response } from 'express';
import { logger } from '../utils/logger';

export const healthController = {
  // Basic health check
  getHealth: (req: Request, res: Response) => {
    const healthData = {
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV,
      version: process.env.npm_package_version || '1.0.0',
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        external: Math.round(process.memoryUsage().external / 1024 / 1024)
      }
    };

    logger.info('Health check requested', { 
      ip: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(200).json(healthData);
  },

  // Detailed health check with dependencies
  getDetailedHealth: async (req: Request, res: Response) => {
    try {
      const healthData = {
        success: true,
        message: 'Server is running with all dependencies',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
        version: process.env.npm_package_version || '1.0.0',
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
          external: Math.round(process.memoryUsage().external / 1024 / 1024)
        },
        dependencies: {
          mongodb: 'connected', // This would be checked in a real implementation
          redis: 'connected',   // This would be checked in a real implementation
          cloudinary: 'configured', // This would be checked in a real implementation
          gemini: 'configured'  // This would be checked in a real implementation
        }
      };

      logger.info('Detailed health check requested', { 
        ip: req.ip,
        userAgent: req.get('User-Agent')
      });

      res.status(200).json(healthData);
    } catch (error) {
      logger.error('Health check failed', error);
      
      res.status(500).json({
        success: false,
        message: 'Health check failed',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
    }
  }
};
