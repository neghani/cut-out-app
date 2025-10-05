import React, { useState, useEffect } from 'react';
import { SwipeContainer } from '@/components/cutout/SwipeContainer';
import { useAuth } from '@/components/auth/AuthWrapper';
import { UserProfile } from '@/components/auth/UserProfile';
import { LoginButton } from '@/components/auth/LoginButton';
import { SearchBar } from '@/components/discovery/SearchBar';
import { DiscoveryPanel } from '@/components/discovery/DiscoveryPanel';
import { Cutout, GenerateCutoutRequest } from '@/types';
import { cutoutService } from '@/services/cutoutService';

const Home: React.FC = () => {
  const [cutouts, setCutouts] = useState<Cutout[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [showDiscovery, setShowDiscovery] = useState(false);
  const [searchResults, setSearchResults] = useState<Cutout[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { isAuthenticated, user } = useAuth();

  // Fetch cutouts from API ordered by most likes
  useEffect(() => {
    const loadCutouts = async () => {
      setIsLoading(true);
      try {
        await cutoutService.fetchCutouts();
        setCutouts(cutoutService.getCutouts());
      } catch (error) {
        console.error('Failed to load cutouts:', error);
        // Fallback to sample data
        cutoutService.initializeSampleCutouts();
        setCutouts(cutoutService.getCutouts());
      } finally {
        setIsLoading(false);
      }
    };

    loadCutouts();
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
    <div className="h-screen flex flex-col">
      {/* Header with authentication */}
      <div className="flex-shrink-0 bg-white/90 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="flex items-center justify-between px-3 py-2">
          <h1 className="text-lg font-bold text-gray-900 truncate">🎬 Movie Background Generator</h1>
          
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button
              onClick={() => setShowDiscovery(!showDiscovery)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {isAuthenticated ? (
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {user?.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-bold text-gray-600">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-gray-700 hidden sm:block">{user?.name}</span>
              </button>
            ) : (
              <LoginButton />
            )}
          </div>
        </div>
      </div>

      {/* Discovery Panel */}
      {showDiscovery && (
        <div 
          className="absolute top-16 left-0 right-0 z-40 p-2 bg-white/95 backdrop-blur-sm max-h-80 overflow-y-auto"
          onClick={() => setShowDiscovery(false)}
        >
          <div 
            className="max-w-sm mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <SearchBar
              onSearchResults={setSearchResults}
              onSearching={setIsSearching}
            />
            <div className="mt-2">
              <DiscoveryPanel
                onCutoutSelect={(cutout) => {
                  // Find the cutout in the current list and scroll to it
                  const index = cutouts.findIndex(c => c.id === cutout.id);
                  if (index !== -1) {
                    // Scroll to the cutout (this would need to be implemented in SwipeContainer)
                    setShowDiscovery(false);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        <SwipeContainer
          cutouts={searchResults.length > 0 ? searchResults : cutouts}
          onSwipeUp={handleSwipeUp}
          onSwipeDown={handleSwipeDown}
          onLike={handleLike}
          onShare={handleShare}
          onGenerate={handleGenerate}
          isLoading={isLoading || isSearching}
        />
      </div>

      {/* Profile Modal */}
      {showProfile && isAuthenticated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-md w-full mx-4">
            <UserProfile />
            <button
              onClick={() => setShowProfile(false)}
              className="mt-4 w-full px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;