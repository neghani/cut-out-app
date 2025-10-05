import { Cutout } from '../types';

export class InstagramService {
  // Generate Instagram post content
  static generatePostContent(cutout: Cutout): string {
    const hashtags = cutout.tags.map(tag => `#${tag}`).join(' ');
    const prompt = cutout.prompt;
    
    return `${prompt}\n\nGenerated with AI ✨\n\n${hashtags}\n\n#AI #Art #Generated #Creative`;
  }

  // Create shareable link for cutout
  static createShareableLink(cutoutId: string): string {
    const baseUrl = window.location.origin;
    return `${baseUrl}/cutout/${cutoutId}`;
  }

  // Share to Instagram (opens Instagram with pre-filled content)
  static shareToInstagram(cutout: Cutout): void {
    try {
      const postContent = this.generatePostContent(cutout);
      const shareableLink = this.createShareableLink(cutout.id);
      
      // Create a temporary text area to copy content
      const textArea = document.createElement('textarea');
      textArea.value = `${postContent}\n\n${shareableLink}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);

      // Open Instagram in new tab
      window.open('https://www.instagram.com/', '_blank');
      
      // Show notification
      this.showNotification('Content copied! Paste it in your Instagram post.');
    } catch (error) {
      console.error('Instagram sharing failed:', error);
      this.showNotification('Failed to share to Instagram. Please try again.');
    }
  }

  // Share to Instagram Stories (using Web Share API if available)
  static async shareToStories(cutout: Cutout): Promise<void> {
    try {
      if (navigator.share) {
        const shareData = {
          title: cutout.title,
          text: this.generatePostContent(cutout),
          url: this.createShareableLink(cutout.id)
        };

        await navigator.share(shareData);
      } else {
        // Fallback to regular sharing
        this.shareToInstagram(cutout);
      }
    } catch (error) {
      console.error('Instagram Stories sharing failed:', error);
      this.showNotification('Failed to share to Instagram Stories. Please try again.');
    }
  }

  // Generate Instagram-compatible image URL
  static getInstagramImageUrl(cutout: Cutout): string {
    // In a real implementation, you might want to:
    // 1. Resize the image to Instagram's preferred dimensions
    // 2. Add watermarks or branding
    // 3. Optimize for Instagram's compression
    
    return cutout.generatedImageUrl;
  }

  // Create Instagram post preview
  static createPostPreview(cutout: Cutout): {
    imageUrl: string;
    caption: string;
    hashtags: string[];
    shareableLink: string;
  } {
    return {
      imageUrl: this.getInstagramImageUrl(cutout),
      caption: this.generatePostContent(cutout),
      hashtags: cutout.tags,
      shareableLink: this.createShareableLink(cutout.id)
    };
  }

  // Download image for Instagram
  static downloadImageForInstagram(cutout: Cutout): void {
    try {
      const link = document.createElement('a');
      link.href = cutout.generatedImageUrl;
      link.download = `instagram-${cutout.title.replace(/[^a-zA-Z0-9]/g, '-')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      this.showNotification('Image downloaded! You can now upload it to Instagram.');
    } catch (error) {
      console.error('Image download failed:', error);
      this.showNotification('Failed to download image. Please try again.');
    }
  }

  // Show notification to user
  private static showNotification(message: string): void {
    // You can integrate with your notification system here
    // For now, we'll use a simple alert
    alert(message);
  }

  // Get Instagram post dimensions
  static getInstagramDimensions(): { width: number; height: number } {
    return {
      width: 1080,
      height: 1080
    };
  }

  // Validate image for Instagram
  static validateImageForInstagram(imageUrl: string): Promise<boolean> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const imageAspectRatio = img.width / img.height;
        
        // Check if image is square or close to square
        const isSquare = Math.abs(imageAspectRatio - 1) < 0.1;
        resolve(isSquare);
      };
      img.onerror = () => resolve(false);
      img.src = imageUrl;
    });
  }
}
