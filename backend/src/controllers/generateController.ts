import { Request, Response } from 'express';
import { geminiService } from '../services/geminiService';
import { cloudinaryService } from '../services/cloudinaryService';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';
import { ApiResponse, GenerateImageRequest } from '../types';

// Generate image from prompt
export const generateImage = asyncHandler(async (req: Request, res: Response) => {
  const { prompt, baseImageUrl, style, quality }: GenerateImageRequest = req.body;
  const _userId = (req as any).user?.id;

  if (!prompt) {
    return res.status(400).json({
      success: false,
      error: {
        type: 'ValidationError',
        message: 'Prompt is required',
        code: '400'
      }
    });
  }

  try {
    logger.info('Starting image generation', { 
      userId: _userId, 
      prompt: prompt.substring(0, 100) + '...',
      style,
      quality
    });

    // Generate image using Gemini
    const generationResult = await geminiService.generateImage({
      prompt,
      baseImageUrl,
      style,
      quality
    });

    // Upload to Cloudinary
    const uploadResult = await cloudinaryService.uploadImage(
      generationResult.imageUrl,
      'cutouts',
      generationResult.cloudinaryPublicId
    );

    const response: ApiResponse = {
      success: true,
      data: {
        imageUrl: uploadResult.url,
        cloudinaryPublicId: uploadResult.publicId,
        generationId: generationResult.generationId,
        cost: generationResult.cost,
        metadata: generationResult.metadata
      }
    };

    logger.info('Image generation completed successfully', {
      userId: _userId,
      generationId: generationResult.generationId,
      cost: generationResult.cost
    });

    return res.status(201).json(response);
  } catch (error) {
    logger.error('Image generation failed', { userId: _userId, error });
    
    return res.status(500).json({
      success: false,
      error: {
        type: 'GenerationError',
        message: 'Failed to generate image',
        code: '500'
      }
    });
  }
});

// Generate variation of existing image
export const generateVariation = asyncHandler(async (req: Request, res: Response) => {
  const { imageUrl, prompt, variationStrength } = req.body;
  const _userId = (req as any).user?.id;

  if (!imageUrl || !prompt) {
    return res.status(400).json({
      success: false,
      error: {
        type: 'ValidationError',
        message: 'Image URL and prompt are required',
        code: '400'
      }
    });
  }

  try {
    logger.info('Starting image variation generation', { 
      userId: _userId, 
      imageUrl,
      prompt: prompt.substring(0, 100) + '...',
      variationStrength
    });

    // Generate variation using Gemini
    const variationResult = await geminiService.generateVariation(
      imageUrl,
      prompt,
      variationStrength
    );

    // Upload to Cloudinary
    const uploadResult = await cloudinaryService.uploadImage(
      variationResult.imageUrl,
      'cutouts',
      variationResult.cloudinaryPublicId
    );

    const response: ApiResponse = {
      success: true,
      data: {
        imageUrl: uploadResult.url,
        cloudinaryPublicId: uploadResult.publicId,
        generationId: variationResult.generationId,
        cost: variationResult.cost,
        metadata: variationResult.metadata
      }
    };

    logger.info('Image variation generation completed successfully', {
      userId: _userId,
      generationId: variationResult.generationId,
      cost: variationResult.cost
    });

    return res.status(201).json(response);
  } catch (error) {
    logger.error('Image variation generation failed', { userId: _userId, error });
    
    return res.status(500).json({
      success: false,
      error: {
        type: 'GenerationError',
        message: 'Failed to generate image variation',
        code: '500'
      }
    });
  }
});

// Analyze image
export const analyzeImage = asyncHandler(async (req: Request, res: Response) => {
  const { imageUrl } = req.body;
  const _userId = (req as any).user?.id;

  if (!imageUrl) {
    return res.status(400).json({
      success: false,
      error: {
        type: 'ValidationError',
        message: 'Image URL is required',
        code: '400'
      }
    });
  }

  try {
    logger.info('Starting image analysis', { userId: _userId, imageUrl });

    const analysis = await geminiService.analyzeImage(imageUrl);

    const response: ApiResponse = {
      success: true,
      data: {
        analysis,
        imageUrl
      }
    };

    logger.info('Image analysis completed successfully', { userId: _userId });

    return res.status(200).json(response);
  } catch (error) {
    logger.error('Image analysis failed', { userId: _userId, error });
    
    return res.status(500).json({
      success: false,
      error: {
        type: 'AnalysisError',
        message: 'Failed to analyze image',
        code: '500'
      }
    });
  }
});

// Get generation status
export const getGenerationStatus = asyncHandler(async (req: Request, res: Response) => {
  const { generationId } = req.params;
  const _userId = (req as any).user?.id;

  if (!generationId) {
    return res.status(400).json({
      success: false,
      error: {
        type: 'ValidationError',
        message: 'Generation ID is required',
        code: '400'
      }
    });
  }

  // This would typically check a database for generation status
  // For now, we'll return a mock status
  const response: ApiResponse = {
    success: true,
    data: {
      generationId,
      status: 'completed',
      progress: 100,
      estimatedTime: 0
    }
  };

  return res.status(200).json(response);
});

