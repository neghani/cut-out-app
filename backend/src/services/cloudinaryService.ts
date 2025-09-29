import { v2 as cloudinary } from 'cloudinary';
import { logger } from '../utils/logger';

class CloudinaryService {
  constructor() {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      logger.warn('Cloudinary credentials not found, using mock mode');
      return;
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true
    });

    logger.info('Cloudinary service initialized');
  }

  async uploadImage(
    imageUrl: string, 
    folder: string = 'cutouts',
    publicId?: string
  ): Promise<{ url: string; publicId: string }> {
    try {
      logger.info('Uploading image to Cloudinary', { imageUrl, folder, publicId });

      // If cloudinary is not configured, return the original URL
      if (!cloudinary.config().cloud_name) {
        logger.warn('Cloudinary not configured, returning original URL');
        return {
          url: imageUrl,
          publicId: publicId || `mock_${Date.now()}`
        };
      }

      const result = await cloudinary.uploader.upload(imageUrl, {
        folder,
        public_id: publicId,
        resource_type: 'image',
        quality: 'auto',
        fetch_format: 'auto',
        transformation: [
          { width: 512, height: 512, crop: 'fill', gravity: 'auto' },
          { quality: 'auto' }
        ]
      });

      logger.info('Image uploaded successfully', { 
        publicId: result.public_id,
        url: result.secure_url
      });

      return {
        url: result.secure_url,
        publicId: result.public_id
      };
    } catch (error) {
      logger.error('Failed to upload image to Cloudinary', error);
      throw new Error(`Image upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async uploadFromBuffer(
    buffer: Buffer,
    folder: string = 'cutouts',
    publicId?: string
  ): Promise<{ url: string; publicId: string }> {
    try {
      logger.info('Uploading image buffer to Cloudinary', { folder, publicId });

      const result = await cloudinary.uploader.upload(
        `data:image/jpeg;base64,${buffer.toString('base64')}`,
        {
          folder,
          public_id: publicId,
          resource_type: 'image',
          quality: 'auto',
          fetch_format: 'auto',
          transformation: [
            { width: 512, height: 512, crop: 'fill', gravity: 'auto' },
            { quality: 'auto' }
          ]
        }
      );

      logger.info('Image buffer uploaded successfully', { 
        publicId: result.public_id,
        url: result.secure_url
      });

      return {
        url: result.secure_url,
        publicId: result.public_id
      };
    } catch (error) {
      logger.error('Failed to upload image buffer to Cloudinary', error);
      throw new Error(`Image buffer upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    try {
      logger.info('Deleting image from Cloudinary', { publicId });

      const result = await cloudinary.uploader.destroy(publicId);
      
      if (result.result === 'ok') {
        logger.info('Image deleted successfully', { publicId });
      } else {
        logger.warn('Image deletion may have failed', { publicId, result });
      }
    } catch (error) {
      logger.error('Failed to delete image from Cloudinary', error);
      throw new Error(`Image deletion failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getImageInfo(publicId: string): Promise<any> {
    try {
      logger.info('Getting image info from Cloudinary', { publicId });

      const result = await cloudinary.api.resource(publicId);
      
      return result;
    } catch (error) {
      logger.error('Failed to get image info from Cloudinary', error);
      throw new Error(`Failed to get image info: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  generateOptimizedUrl(publicId: string, transformations?: any): string {
    try {
      const defaultTransformations = {
        width: 512,
        height: 512,
        crop: 'fill',
        gravity: 'auto',
        quality: 'auto',
        fetch_format: 'auto'
      };

      const finalTransformations = { ...defaultTransformations, ...transformations };
      
      return cloudinary.url(publicId, {
        ...finalTransformations,
        secure: true
      });
    } catch (error) {
      logger.error('Failed to generate optimized URL', error);
      throw new Error(`URL generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async createTransformation(publicId: string, transformations: any): Promise<string> {
    try {
      logger.info('Creating image transformation', { publicId, transformations });

      const url = cloudinary.url(publicId, {
        ...transformations,
        secure: true
      });

      return url;
    } catch (error) {
      logger.error('Failed to create image transformation', error);
      throw new Error(`Transformation creation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const cloudinaryService = new CloudinaryService();

