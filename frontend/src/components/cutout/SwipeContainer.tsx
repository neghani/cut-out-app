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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startY, setStartY] = useState(0);
  const [currentY, setCurrentY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentCutout = cutouts[currentIndex];
  const nextCutout = cutouts[currentIndex + 1];

  // Handle touch/mouse events for swipe gestures
  const handleStart = (clientY: number) => {
    setStartY(clientY);
    setCurrentY(clientY);
    setIsDragging(true);
  };

  const handleMove = (clientY: number) => {
    if (!isDragging) return;
    setCurrentY(clientY);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    
    const deltaY = currentY - startY;
    const threshold = 100; // Minimum swipe distance
    
    if (Math.abs(deltaY) > threshold) {
      if (deltaY > 0 && currentIndex > 0) {
        // Swipe down - go to previous
        setCurrentIndex(prev => prev - 1);
        onSwipeDown(currentCutout);
      } else if (deltaY < 0 && currentIndex < cutouts.length - 1) {
        // Swipe up - go to next
        setCurrentIndex(prev => prev + 1);
        onSwipeUp(currentCutout);
      }
    }
    
    setIsDragging(false);
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  // Mouse events (for desktop testing)
  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientY);
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
        onSwipeDown(currentCutout);
      } else if (e.key === 'ArrowDown' && currentIndex < cutouts.length - 1) {
        setCurrentIndex(prev => prev + 1);
        onSwipeUp(currentCutout);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, cutouts.length, currentCutout, onSwipeUp, onSwipeDown]);

  // Calculate transform based on drag
  const getTransform = () => {
    if (!isDragging) return 'translateY(0)';
    
    const deltaY = currentY - startY;
    const maxDelta = 200; // Maximum drag distance
    const clampedDelta = Math.max(-maxDelta, Math.min(maxDelta, deltaY));
    
    return `translateY(${clampedDelta}px)`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
        <LoadingSpinner size="xl" text="Loading cutouts..." />
      </div>
    );
  }

  if (!cutouts.length) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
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
    <div className="relative h-screen overflow-hidden bg-black">
      {/* Main cutout */}
      <div
        ref={containerRef}
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: getTransform() }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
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

      {/* Next cutout preview */}
      {nextCutout && (
        <div className="absolute inset-0 transform translate-y-full">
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
        <div className="text-sm">↑ Swipe up for next</div>
      </div>
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white/70">
        <div className="text-sm">↓ Swipe down for previous</div>
      </div>

      {/* Progress indicator */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm">
        {currentIndex + 1} of {cutouts.length}
      </div>
    </div>
  );
};
