import { Cutout, GenerateCutoutRequest, GenerateCutoutResponse } from '@/types';
import { generateService } from './generateService';
import { apiClient } from './api';

export class CutoutService {
  private static instance: CutoutService;
  private cutouts: Cutout[] = [];
  private currentUser = {
    id: 'user-1',
    name: 'Demo User',
    email: 'demo@example.com',
    profilePicture: 'https://picsum.photos/100/100?random=user'
  };

  static getInstance(): CutoutService {
    if (!CutoutService.instance) {
      CutoutService.instance = new CutoutService();
    }
    return CutoutService.instance;
  }

  // Fetch cutouts from API ordered by most likes
  async fetchCutouts(): Promise<void> {
    try {
      const response = await apiClient.get('/cutouts?sort=likes&order=desc');
      if (response.success) {
        this.cutouts = response.data.cutouts || [];
      } else {
        // Fallback to sample data if API fails
        this.initializeSampleCutouts();
      }
    } catch (error) {
      console.error('Failed to fetch cutouts:', error);
      // Fallback to sample data
      this.initializeSampleCutouts();
    }
  }

  // Initialize with VIRAL MOVIE BACKGROUND cutouts (fallback)
  initializeSampleCutouts(): void {
    this.cutouts = [
      {
        id: 'cutout-1',
        title: 'Dune Desert Epic',
        prompt: 'Epic desert landscape from Dune movie, massive sand dunes, two moons in sky, spice harvester in distance, cinematic lighting, Arrakis atmosphere',
        baseImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['dune', 'desert', 'sci-fi', 'cinematic', 'viral'],
        isPublic: true,
        engagement: {
          likes: 1247,
          shares: 89,
          views: 15600
        },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
      },
      {
        id: 'cutout-2',
        title: 'Avatar Pandora Jungle',
        prompt: 'Lush alien jungle from Avatar movie, bioluminescent plants, floating mountains, Na\'vi world, James Cameron cinematic style, otherworldly beauty',
        baseImageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['avatar', 'pandora', 'jungle', 'alien', 'viral'],
        isPublic: true,
        engagement: {
          likes: 892,
          shares: 156,
          views: 12300
        },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() // 4 hours ago
      },
      {
        id: 'cutout-3',
        title: 'Blade Runner 2049',
        prompt: 'Neon-soaked cyberpunk cityscape from Blade Runner 2049, flying cars, holographic ads, rain-soaked streets, Denis Villeneuve cinematography, dystopian future',
        baseImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['blade-runner', 'cyberpunk', 'neon', 'dystopian', 'viral'],
        isPublic: true,
        engagement: {
          likes: 2103,
          shares: 234,
          views: 28900
        },
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() // 6 hours ago
      },
      {
        id: 'cutout-4',
        title: 'Interstellar Space',
        prompt: 'Epic space scene from Interstellar movie, black hole Gargantua, wormhole, space station Endurance, Christopher Nolan cinematography, cosmic scale',
        baseImageUrl: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['interstellar', 'space', 'black-hole', 'cosmic', 'viral'],
        isPublic: true,
        engagement: {
          likes: 3456,
          shares: 567,
          views: 45600
        },
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() // 8 hours ago
      },
      {
        id: 'cutout-5',
        title: 'Lord of the Rings Rivendell',
        prompt: 'Majestic elven city of Rivendell from Lord of the Rings, waterfalls, ancient architecture, golden light, Peter Jackson cinematography, Middle-earth magic',
        baseImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['lotr', 'rivendell', 'fantasy', 'elven', 'viral'],
        isPublic: true,
        engagement: {
          likes: 1789,
          shares: 123,
          views: 19800
        },
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
      },
      {
        id: 'cutout-6',
        title: 'Star Wars Tatooine',
        prompt: 'Desert planet Tatooine from Star Wars, twin suns, moisture farm, Luke Skywalker\'s home, iconic Star Wars cinematography, sci-fi epic',
        baseImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['star-wars', 'tatooine', 'desert', 'sci-fi', 'viral'],
        isPublic: true,
        engagement: {
          likes: 4567,
          shares: 789,
          views: 67800
        },
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() // 1 hour ago
      },
      {
        id: 'cutout-7',
        title: 'Marvel Wakanda',
        prompt: 'Futuristic African nation of Wakanda from Black Panther, vibranium technology, advanced architecture, Ryan Coogler cinematography, Afrofuturism',
        baseImageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['wakanda', 'black-panther', 'afrofuturism', 'marvel', 'viral'],
        isPublic: true,
        engagement: {
          likes: 3890,
          shares: 456,
          views: 54300
        },
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() // 3 hours ago
      },
      {
        id: 'cutout-8',
        title: 'Matrix Digital Rain',
        prompt: 'Iconic Matrix digital rain effect, green code falling, cyberpunk aesthetic, Wachowski sisters cinematography, reality vs simulation',
        baseImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop',
        generatedImageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop',
        user: this.currentUser,
        tags: ['matrix', 'digital-rain', 'cyberpunk', 'code', 'viral'],
        isPublic: true,
        engagement: {
          likes: 5678,
          shares: 1234,
          views: 78900
        },
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() // 5 hours ago
      }
    ];
  }

  // Get all cutouts
  getCutouts(): Cutout[] {
    return [...this.cutouts];
  }

  // Get cutouts from API
  async getCutoutsFromAPI(page: number = 1, limit: number = 10): Promise<{ cutouts: Cutout[]; total: number; pages: number }> {
    try {
      const response = await apiClient.get(`/cutouts?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cutouts from API:', error);
      // Fallback to local cutouts
      return {
        cutouts: this.cutouts,
        total: this.cutouts.length,
        pages: 1
      };
    }
  }

  // Get cutout by ID
  getCutoutById(id: string): Cutout | undefined {
    return this.cutouts.find(cutout => cutout.id === id);
  }

  // Generate a new cutout
  async generateCutout(request: GenerateCutoutRequest): Promise<GenerateCutoutResponse> {
    try {
      // Generate the image using the existing service
      const response = await generateService.generateImage({
        prompt: request.prompt,
        baseImageUrl: request.baseImageUrl,
        quality: request.quality === 'hd' ? 'high' : 'standard'
      });

      // Create new cutout
      const newCutout: Cutout = {
        id: `cutout-${Date.now()}`,
        title: request.title || this.generateTitleFromPrompt(request.prompt),
        prompt: request.prompt,
        baseImageUrl: request.baseImageUrl || '',
        generatedImageUrl: response.imageUrl,
        user: this.currentUser,
        tags: this.extractTagsFromPrompt(request.prompt),
        isPublic: true,
        engagement: {
          likes: 0,
          shares: 0,
          views: 1
        },
        createdAt: new Date().toISOString()
      };

      // Add to cutouts array (prepend to show newest first)
      this.cutouts.unshift(newCutout);

      return {
        success: true,
        cutout: newCutout,
        message: 'Cutout generated successfully!'
      };
    } catch (error) {
      console.error('Error generating cutout:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate cutout'
      };
    }
  }

  // Generate a variation of an existing cutout
  async generateVariation(cutoutId: string, newPrompt: string): Promise<GenerateCutoutResponse> {
    const originalCutout = this.getCutoutById(cutoutId);
    if (!originalCutout) {
      return {
        success: false,
        error: 'Original cutout not found'
      };
    }

    return this.generateCutout({
      prompt: newPrompt,
      baseImageUrl: originalCutout.baseImageUrl,
      title: `Variation: ${originalCutout.title}`,
      quality: 'standard'
    });
  }

  // Like a cutout
  likeCutout(cutoutId: string): boolean {
    const cutout = this.getCutoutById(cutoutId);
    if (cutout) {
      cutout.engagement.likes += 1;
      // Also update via API
      this.updateEngagementAPI(cutoutId, 'likes', true);
      return true;
    }
    return false;
  }

  // Update engagement via API
  async updateEngagementAPI(cutoutId: string, field: 'likes' | 'shares' | 'views' | 'comments', increment: boolean = true): Promise<void> {
    try {
      await apiClient.put(`/cutouts/${cutoutId}/engagement`, { field, increment });
    } catch (error) {
      console.error('Failed to update engagement via API:', error);
      // Continue with local update
    }
  }

  // Share a cutout
  shareCutout(cutoutId: string): boolean {
    const cutout = this.getCutoutById(cutoutId);
    if (cutout) {
      cutout.engagement.shares += 1;
      // Also update via API
      this.updateEngagementAPI(cutoutId, 'shares', true);
      return true;
    }
    return false;
  }

  // View a cutout (increment view count)
  viewCutout(cutoutId: string): boolean {
    const cutout = this.getCutoutById(cutoutId);
    if (cutout) {
      cutout.engagement.views += 1;
      return true;
    }
    return false;
  }

  // Delete a cutout
  deleteCutout(cutoutId: string): boolean {
    const index = this.cutouts.findIndex(cutout => cutout.id === cutoutId);
    if (index !== -1) {
      this.cutouts.splice(index, 1);
      return true;
    }
    return false;
  }

  // Search cutouts by query
  searchCutouts(query: string): Cutout[] {
    const lowercaseQuery = query.toLowerCase();
    return this.cutouts.filter(cutout =>
      cutout.title.toLowerCase().includes(lowercaseQuery) ||
      cutout.prompt.toLowerCase().includes(lowercaseQuery) ||
      cutout.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
  }

  // Get cutouts by tag
  getCutoutsByTag(tag: string): Cutout[] {
    return this.cutouts.filter(cutout =>
      cutout.tags.some(t => t.toLowerCase() === tag.toLowerCase())
    );
  }

  // Helper methods
  private generateTitleFromPrompt(prompt: string): string {
    // Simple title generation - take first few words and capitalize
    const words = prompt.split(' ').slice(0, 4);
    return words.map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
  }

  private extractTagsFromPrompt(prompt: string): string[] {
    // Simple tag extraction - look for common keywords
    const commonTags = [
      'futuristic', 'fantasy', 'space', 'ocean', 'forest', 'city', 'nature',
      'abstract', 'minimalist', 'vintage', 'modern', 'colorful', 'dark',
      'bright', 'mystical', 'magical', 'sci-fi', 'steampunk', 'cyberpunk'
    ];

    const lowercasePrompt = prompt.toLowerCase();
    return commonTags.filter(tag => 
      lowercasePrompt.includes(tag)
    ).slice(0, 4); // Limit to 4 tags
  }
}

export const cutoutService = CutoutService.getInstance();
