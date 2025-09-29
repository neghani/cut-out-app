// Common types used across the application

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
  _id: string;
  googleId: string;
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
  createdAt: Date;
  updatedAt: Date;
}

export interface Cutout {
  _id: string;
  userId: string;
  title: string;
  prompt: string;
  baseImageUrl?: string;
  generatedImageUrl: string;
  cloudinaryPublicId: string;
  tags: string[];
  isPublic: boolean;
  engagement: {
    likes: number;
    shares: number;
    views: number;
  };
  metadata: {
    generationTime: number;
    model: string;
    cost: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Generation {
  _id: string;
  userId: string;
  cutoutId?: string;
  prompt: string;
  baseImageUrl?: string;
  generatedImageUrl: string;
  model: string;
  cost: number;
  status: 'pending' | 'completed' | 'failed';
  error?: string;
  metadata: {
    generationTime: number;
    imageSize: number;
    quality: string;
  };
  createdAt: Date;
  completedAt?: Date;
}

export interface JWTPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
  type: 'access' | 'refresh';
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

export interface UpdateCutoutRequest {
  title?: string;
  tags?: string[];
  isPublic?: boolean;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  userId?: string;
  tags?: string[];
  search?: string;
}

