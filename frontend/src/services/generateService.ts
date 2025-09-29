import { apiClient } from './api';
import { GenerateImageRequest, GenerateImageResponse } from '@/types';

export const generateService = {
  // Generate image from prompt
  async generateImage(request: GenerateImageRequest): Promise<GenerateImageResponse> {
    const response = await apiClient.post<GenerateImageResponse>('/generate', request);
    
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to generate image');
    }
    
    return response.data;
  },

  // Generate variation of existing image
  async generateVariation(imageUrl: string, prompt: string, variationStrength: number = 0.5): Promise<GenerateImageResponse> {
    const response = await apiClient.post<GenerateImageResponse>('/generate/variation', {
      imageUrl,
      prompt,
      variationStrength
    });
    
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to generate image variation');
    }
    
    return response.data;
  },

  // Analyze image
  async analyzeImage(imageUrl: string): Promise<{ analysis: string; imageUrl: string }> {
    const response = await apiClient.post<{ analysis: string; imageUrl: string }>('/generate/analyze', {
      imageUrl
    });
    
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to analyze image');
    }
    
    return response.data;
  },

  // Get generation status
  async getGenerationStatus(generationId: string): Promise<{
    generationId: string;
    status: 'pending' | 'completed' | 'failed';
    progress: number;
    estimatedTime: number;
  }> {
    const response = await apiClient.get<{
      generationId: string;
      status: 'pending' | 'completed' | 'failed';
      progress: number;
      estimatedTime: number;
    }>(`/generate/status/${generationId}`);
    
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to get generation status');
    }
    
    return response.data;
  }
};

