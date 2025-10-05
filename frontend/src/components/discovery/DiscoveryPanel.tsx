import React, { useState, useEffect } from 'react';
import { Cutout } from '../../types';
import { apiClient } from '../../services/api';

interface DiscoveryPanelProps {
  onCutoutSelect: (cutout: Cutout) => void;
  className?: string;
}

export const DiscoveryPanel: React.FC<DiscoveryPanelProps> = ({ 
  onCutoutSelect, 
  className = '' 
}) => {
  const [trendingCutouts, setTrendingCutouts] = useState<Cutout[]>([]);
  const [popularTags, setPopularTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'trending' | 'tags' | 'recent'>('trending');

  useEffect(() => {
    loadDiscoveryData();
  }, []);

  const loadDiscoveryData = async () => {
    try {
      setIsLoading(true);
      
      // Load trending cutouts (most liked)
      const trendingResponse = await apiClient.get('/cutouts?sort=likes&limit=6');
      if (trendingResponse.success) {
        setTrendingCutouts(trendingResponse.data.cutouts || []);
      }

      // Load popular tags (mock data for now)
      setPopularTags([
        'futuristic', 'fantasy', 'space', 'ocean', 'forest', 'city',
        'abstract', 'minimalist', 'vintage', 'modern', 'colorful', 'dark'
      ]);
    } catch (error) {
      console.error('Failed to load discovery data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTagClick = async (tag: string) => {
    try {
      const response = await apiClient.get(`/cutouts/search?q=${encodeURIComponent(tag)}`);
      if (response.success) {
        // For now, just select the first result
        const cutouts = response.data.cutouts || [];
        if (cutouts.length > 0) {
          onCutoutSelect(cutouts[0]);
        }
      }
    } catch (error) {
      console.error('Tag search failed:', error);
    }
  };

  if (isLoading) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg max-h-64 overflow-y-auto ${className}`}>
      {/* Header */}
      <div className="p-2 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-900">Discover</h2>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('trending')}
          className={`flex-1 px-2 py-2 text-xs font-medium ${
            activeTab === 'trending'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Trending
        </button>
        <button
          onClick={() => setActiveTab('tags')}
          className={`flex-1 px-2 py-2 text-xs font-medium ${
            activeTab === 'tags'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Tags
        </button>
        <button
          onClick={() => setActiveTab('recent')}
          className={`flex-1 px-2 py-2 text-xs font-medium ${
            activeTab === 'recent'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Recent
        </button>
      </div>

      {/* Content */}
      <div className="p-2">
        {activeTab === 'trending' && (
          <div className="space-y-2">
            <h3 className="text-xs font-medium text-gray-700">Most Liked Cutouts</h3>
            {trendingCutouts.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {trendingCutouts.slice(0, 6).map((cutout) => (
                  <button
                    key={cutout.id}
                    onClick={() => onCutoutSelect(cutout)}
                    className="group relative overflow-hidden rounded aspect-square"
                  >
                    <img
                      src={cutout.generatedImageUrl}
                      alt={cutout.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors">
                      <div className="absolute bottom-1 left-1 right-1">
                        <h4 className="text-white text-xs font-medium truncate">
                          {cutout.title}
                        </h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          <svg className="w-2 h-2 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                          </svg>
                          <span className="text-white text-xs">{cutout.engagement.likes}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-xs text-center py-2">No trending cutouts found</p>
            )}
          </div>
        )}

        {activeTab === 'tags' && (
          <div className="space-y-2">
            <h3 className="text-xs font-medium text-gray-700">Popular Tags</h3>
            <div className="flex flex-wrap gap-1">
              {popularTags.slice(0, 12).map((tag, index) => (
                <button
                  key={index}
                  onClick={() => handleTagClick(tag)}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-blue-100 hover:text-blue-700 transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'recent' && (
          <div className="space-y-2">
            <h3 className="text-xs font-medium text-gray-700">Recently Generated</h3>
            <div className="space-y-1">
              {trendingCutouts.slice(0, 3).map((cutout) => (
                <button
                  key={cutout.id}
                  onClick={() => onCutoutSelect(cutout)}
                  className="w-full flex items-center gap-2 p-1 rounded hover:bg-gray-50 transition-colors"
                >
                  <img
                    src={cutout.generatedImageUrl}
                    alt={cutout.title}
                    className="w-8 h-8 object-cover rounded"
                  />
                  <div className="flex-1 text-left">
                    <h4 className="text-xs font-medium text-gray-900 truncate">
                      {cutout.title}
                    </h4>
                    <p className="text-xs text-gray-500 truncate">
                      {cutout.prompt}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-400">
                        {new Date(cutout.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex items-center gap-1">
                        <svg className="w-2 h-2 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                        <span className="text-xs text-gray-400">{cutout.engagement.likes}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
