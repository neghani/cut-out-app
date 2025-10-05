import React, { useState, useEffect, useRef } from 'react';
import { Cutout } from '@/types';
import { CutoutCard } from './CutoutCard';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface SwipeContainerProps {
  cutouts: Cutout[];
  onSwipeUp: (cutout: Cutout) => void;
  onSwipeDown: (cutout: Cutout) => void;
  onLike: (cutoutId: string) => void;
  onShare: (cutoutId: string) => void;
  onGenerate: (cutout: Cutout) => void;
  isLoading?: boolean;
}

export const SwipeContainer: React.FC<SwipeContainerProps> = ({
  cutouts,
  onSwipeUp,
  onSwipeDown,
  onLike,
  onShare,
  onGenerate,
  isLoading = false
}) => {
  // Horizontal swipe state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentCutout = cutouts[currentIndex];
  const nextCutout = cutouts[currentIndex + 1];
  const prevCutout = cutouts[currentIndex - 1];

  // Horizontal swipe logic
  const handleStart = (clientX: number) => {
    if (isTransitioning) return;
    setStartX(clientX);
    setCurrentX(clientX);
    setIsDragging(true);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || isTransitioning) return;
    setCurrentX(clientX);
  };

  const handleEnd = () => {
    if (!isDragging || isTransitioning) return;
    
    const deltaX = currentX - startX;
    const threshold = 100; // Swipe threshold
    
    console.log('Horizontal swipe detected:', { deltaX, threshold, currentIndex, totalCutouts: cutouts.length });
    
    if (Math.abs(deltaX) > threshold) {
      setIsTransitioning(true);
      
      if (deltaX > 0 && currentIndex > 0) {
        // Swipe right - go to previous
        console.log('Swiping right to previous');
        setCurrentIndex(prev => prev - 1);
        onSwipeDown(currentCutout);
      } else if (deltaX < 0 && currentIndex < cutouts.length - 1) {
        // Swipe left - go to next
        console.log('Swiping left to next');
        setCurrentIndex(prev => prev + 1);
        onSwipeUp(currentCutout);
      }
      
      // Reset transition after animation
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }
    
    setIsDragging(false);
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    handleEnd();
  };

  // Mouse events (for desktop testing)
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  // Global mouse events for better drag handling
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };

    const handleGlobalMouseUp = () => {
      if (isDragging) {
        handleEnd();
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, currentX, startX, currentIndex, cutouts.length, currentCutout, onSwipeUp, onSwipeDown]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;
      
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
        onSwipeDown(currentCutout);
      } else if (e.key === 'ArrowRight' && currentIndex < cutouts.length - 1) {
        setCurrentIndex(prev => prev + 1);
        onSwipeUp(currentCutout);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTransitioning, currentIndex, cutouts.length, currentCutout, onSwipeUp, onSwipeDown]);

  // Calculate transform for horizontal swipe animation
  const getTransform = () => {
    if (!isDragging) return 'translateX(0)';
    
    const deltaX = currentX - startX;
    const maxDelta = 200; // Maximum drag distance
    const clampedDelta = Math.max(-maxDelta, Math.min(maxDelta, deltaX));
    
    return `translateX(${clampedDelta}px)`;
  };

  // Get next cutout opacity for preview
  const getNextCutoutOpacity = () => {
    if (!isDragging) return 0;
    
    const deltaX = currentX - startX;
    if (deltaX < 0) {
      // Swiping left - show next cutout
      const progress = Math.min(Math.abs(deltaX) / 100, 1);
      return progress * 0.3; // Max 30% opacity
    }
    return 0;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary-50 to-secondary-50">
        <LoadingSpinner size="xl" text="Loading cutouts..." />
      </div>
    );
  }

  if (!cutouts.length) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No cutouts yet</h2>
          <p className="text-gray-600 mb-8">Start by generating your first image!</p>
          <button
            onClick={() => onGenerate({} as Cutout)}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Generate First Cutout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full overflow-hidden bg-black">
      {/* Previous cutout (left side) */}
      {prevCutout && (
        <div className="absolute inset-0 transform -translate-x-full">
          <CutoutCard
            cutout={prevCutout}
            isActive={false}
            onLike={() => onLike(prevCutout.id)}
            onShare={() => onShare(prevCutout.id)}
            onGenerate={() => onGenerate(prevCutout)}
            onUserClick={(userId) => console.log('User clicked:', userId)}
          />
        </div>
      )}

      {/* Main cutout */}
      <div
        ref={containerRef}
        className="absolute inset-0 transition-transform duration-300 ease-out cursor-grab active:cursor-grabbing"
        style={{ transform: getTransform() }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {currentCutout && (
          <CutoutCard
            cutout={currentCutout}
            isActive={true}
            onLike={() => onLike(currentCutout.id)}
            onShare={() => onShare(currentCutout.id)}
            onGenerate={() => onGenerate(currentCutout)}
            onUserClick={(userId) => console.log('User clicked:', userId)}
          />
        )}
      </div>

      {/* Next cutout (right side) */}
      {nextCutout && (
        <div 
          className="absolute inset-0 transform translate-x-full transition-opacity duration-200"
          style={{ opacity: getNextCutoutOpacity() }}
        >
          <CutoutCard
            cutout={nextCutout}
            isActive={false}
            onLike={() => onLike(nextCutout.id)}
            onShare={() => onShare(nextCutout.id)}
            onGenerate={() => onGenerate(nextCutout)}
            onUserClick={(userId) => console.log('User clicked:', userId)}
          />
        </div>
      )}

      {/* Swipe indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {cutouts.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Navigation hints */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white/70">
        <div className="text-sm flex items-center gap-2">
          <span className="text-lg">←</span>
          <span>Swipe left for next</span>
        </div>
      </div>
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white/70">
        <div className="text-sm flex items-center gap-2">
          <span>Swipe right for previous</span>
          <span className="text-lg">→</span>
        </div>
      </div>

      {/* Swipe feedback */}
      {isDragging && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/80 text-lg font-semibold">
          {currentX - startX > 0 ? '→ Swipe right' : '← Swipe left'}
        </div>
      )}

      {/* Progress indicator */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm">
        {currentIndex + 1} of {cutouts.length}
      </div>
    </div>
  );
};

