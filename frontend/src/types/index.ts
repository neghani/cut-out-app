// Common types used across the frontend application

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    type: string;
    message: string;
    code?: string;
    details?: any;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  profilePicture?: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
  stats: {
    totalGenerations: number;
    totalLikes: number;
    totalShares: number;
  };
  subscription: {
    plan: 'free' | 'premium';
    monthlyLimit: number;
    usedThisMonth: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Cutout {
  id: string;
  title: string;
  prompt: string;
  generatedImageUrl: string;
  baseImageUrl?: string;
  tags: string[];
  isPublic: boolean;
  engagement: {
    likes: number;
    shares: number;
    views: number;
  };
  createdAt: string;
  user: {
    id: string;
    name: string;
    profilePicture?: string;
  };
}

export interface GenerateImageRequest {
  prompt: string;
  baseImageUrl?: string;
  style?: string;
  quality?: 'standard' | 'high';
}

export interface GenerateImageResponse {
  imageUrl: string;
  cloudinaryPublicId: string;
  generationId: string;
  cost: number;
  metadata: {
    generationTime: number;
    model: string;
    imageSize: number;
  };
}

export interface CreateCutoutRequest {
  title: string;
  prompt: string;
  baseImageUrl?: string;
  tags: string[];
  isPublic: boolean;
}

export interface SwipeDirection {
  direction: 'up' | 'down' | 'left' | 'right';
  velocity: number;
}

export interface SwipeState {
  currentIndex: number;
  isTransitioning: boolean;
  direction: SwipeDirection | null;
}

export interface CutoutCardProps {
  cutout: Cutout;
  isActive: boolean;
  onLike: () => void;
  onShare: () => void;
  onGenerate: () => void;
  onUserClick: (userId: string) => void;
}

export interface SwipeContainerProps {
  cutouts: Cutout[];
  onSwipeUp: (cutout: Cutout) => void;
  onSwipeDown: (cutout: Cutout) => void;
  onLike: (cutoutId: string) => void;
  onShare: (cutoutId: string) => void;
  onGenerate: (cutout: Cutout) => void;
  isLoading?: boolean;
}

export interface GenerateCutoutRequest {
  prompt: string;
  baseImageUrl?: string;
  title?: string;
  quality?: 'standard' | 'hd';
}

export interface GenerateCutoutResponse {
  success: boolean;
  cutout?: Cutout;
  message?: string;
  error?: string;
}

