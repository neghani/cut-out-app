import React, { useState, useEffect } from 'react';
import { SwipeContainer } from '@/components/cutout/SwipeContainer';
import { Cutout, GenerateCutoutRequest } from '@/types';
import { cutoutService } from '@/services/cutoutService';

const Home: React.FC = () => {
  const [cutouts, setCutouts] = useState<Cutout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize sample cutouts
  useEffect(() => {
    const initializeCutouts = () => {
      cutoutService.initializeSampleCutouts();
      setCutouts(cutoutService.getCutouts());
      setIsLoading(false);
    };

    initializeCutouts();
  }, []);

  const handleSwipeUp = (cutout: Cutout) => {
    console.log('Swiped up on:', cutout.title);
    // Track analytics or perform other actions
  };

  const handleSwipeDown = (cutout: Cutout) => {
    console.log('Swiped down on:', cutout.title);
    // Track analytics or perform other actions
  };

  const handleLike = (cutoutId: string) => {
    const success = cutoutService.likeCutout(cutoutId);
    if (success) {
      setCutouts(cutoutService.getCutouts());
    }
  };

  const handleShare = (cutoutId: string) => {
    const success = cutoutService.shareCutout(cutoutId);
    if (success) {
      setCutouts(cutoutService.getCutouts());
    }
  };

  const handleGenerate = async (baseCutout: Cutout) => {
    try {
      const request: GenerateCutoutRequest = {
        prompt: baseCutout.prompt,
        baseImageUrl: baseCutout.baseImageUrl,
        title: `My version of ${baseCutout.title}`,
        quality: 'standard'
      };

      const response = await cutoutService.generateCutout(request);
      
      if (response.success && response.cutout) {
        setCutouts(cutoutService.getCutouts());
        console.log('Generated new cutout:', response.cutout.title);
      } else {
        console.error('Failed to generate cutout:', response.error);
      }
    } catch (error) {
      console.error('Error generating cutout:', error);
    }
  };

  return (
    <div className="h-screen overflow-hidden">
      <SwipeContainer
        cutouts={cutouts}
        onSwipeUp={handleSwipeUp}
        onSwipeDown={handleSwipeDown}
        onLike={handleLike}
        onShare={handleShare}
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Home;