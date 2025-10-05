import React, { useState } from 'react';
import { Cutout } from '@/types';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { ShareModal } from '../social/ShareModal';

interface CutoutCardProps {
  cutout: Cutout;
  isActive?: boolean;
  onLike: () => void;
  onShare: () => void;
  onGenerate: () => void;
  onUserClick: (userId: string) => void;
}

export const CutoutCard: React.FC<CutoutCardProps> = ({
  cutout,
  onLike,
  onShare,
  onGenerate,
  onUserClick
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike();
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      await onGenerate();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShare = () => {
    onShare();
    // Copy to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={cutout.generatedImageUrl}
          alt={cutout.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-6">
        {/* Top section - User info and actions */}
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onUserClick(cutout.user.id)}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <img
                src={cutout.user.profilePicture || '/default-avatar.png'}
                alt={cutout.user.name}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <div>
                <div className="text-white font-semibold">{cutout.user.name}</div>
                <div className="text-white/70 text-sm">2h ago</div>
              </div>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom section - Cutout info and actions */}
        <div className="space-y-4">
          {/* Title and prompt */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-2">{cutout.title}</h2>
            <p className="text-white/90 text-lg leading-relaxed">{cutout.prompt}</p>
          </div>

          {/* Tags */}
          {cutout.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {cutout.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/20 text-white text-sm rounded-full backdrop-blur-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Like button */}
              <button
                onClick={handleLike}
                className="flex items-center space-x-1 hover:scale-110 transition-transform"
              >
                <div className="relative">
                  <svg
                    className={`w-6 h-6 ${isLiked ? 'text-red-500 fill-current' : 'text-white'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  {isLiked && (
                    <div className="absolute inset-0 animate-ping">
                      <svg
                        className="w-6 h-6 text-red-500 fill-current"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                  )}
                </div>
                <span className="text-white font-semibold text-sm">{cutout.engagement.likes}</span>
              </button>

              {/* Share button */}
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center space-x-1 hover:scale-110 transition-transform"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                <span className="text-white font-semibold text-sm">{cutout.engagement.shares}</span>
              </button>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="inline-flex items-center justify-center font-semibold px-4 py-2 rounded-full text-sm bg-white text-black hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isGenerating ? (
                <LoadingSpinner size="sm" />
              ) : (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Loading overlay */}
      {isGenerating && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
          <div className="text-center">
            <LoadingSpinner size="xl" text="Generating your cutout..." />
          </div>
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        cutout={cutout}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
};
