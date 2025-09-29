import { Cutout, GenerateCutoutRequest, GenerateCutoutResponse } from '@/types';
import { generateService } from './generateService';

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

  // Initialize with sample cutouts
  initializeSampleCutouts(): void {
    this.cutouts = [
      {
        id: 'cutout-1',
        title: 'Futuristic Cityscape',
        prompt: 'A stunning futuristic city with neon lights, flying cars, and towering skyscrapers at sunset',
        baseImageUrl: 'https://picsum.photos/512/512?random=1',
        generatedImageUrl: 'https://picsum.photos/512/512?random=1',
        user: this.currentUser,
        tags: ['futuristic', 'city', 'neon', 'sunset'],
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
        title: 'Mystical Forest',
        prompt: 'An enchanted forest with glowing mushrooms, magical creatures, and ethereal light filtering through ancient trees',
        baseImageUrl: 'https://picsum.photos/512/512?random=2',
        generatedImageUrl: 'https://picsum.photos/512/512?random=2',
        user: this.currentUser,
        tags: ['fantasy', 'forest', 'magic', 'mystical'],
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
        title: 'Ocean Depths',
        prompt: 'A mesmerizing underwater scene with bioluminescent sea creatures, coral reefs, and shafts of sunlight',
        baseImageUrl: 'https://picsum.photos/512/512?random=3',
        generatedImageUrl: 'https://picsum.photos/512/512?random=3',
        user: this.currentUser,
        tags: ['ocean', 'underwater', 'bioluminescent', 'marine'],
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
        title: 'Space Odyssey',
        prompt: 'A breathtaking view of Earth from space with aurora borealis, distant stars, and a space station in orbit',
        baseImageUrl: 'https://picsum.photos/512/512?random=4',
        generatedImageUrl: 'https://picsum.photos/512/512?random=4',
        user: this.currentUser,
        tags: ['space', 'earth', 'aurora', 'astronomy'],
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
        title: 'Steampunk Workshop',
        prompt: 'A Victorian-era workshop filled with brass gears, steam pipes, and intricate mechanical contraptions',
        baseImageUrl: 'https://picsum.photos/512/512?random=5',
        generatedImageUrl: 'https://picsum.photos/512/512?random=5',
        user: this.currentUser,
        tags: ['steampunk', 'workshop', 'mechanical', 'victorian'],
        isPublic: true,
        engagement: {
          likes: 1789,
          shares: 123,
          views: 19800
        },
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
      }
    ];
  }

  // Get all cutouts
  getCutouts(): Cutout[] {
    return [...this.cutouts];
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
      return true;
    }
    return false;
  }

  // Share a cutout
  shareCutout(cutoutId: string): boolean {
    const cutout = this.getCutoutById(cutoutId);
    if (cutout) {
      cutout.engagement.shares += 1;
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
