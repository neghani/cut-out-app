import { apiClient } from './api';
import { User, AuthTokens } from '../store/authStore';

export class AuthService {
  // Start Google OAuth flow
  static startGoogleAuth(): void {
    window.location.href = `${(import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`;
  }

  // Handle OAuth callback (this would be called from a callback page)
  static async handleOAuthCallback(): Promise<{ user: User; tokens: AuthTokens }> {
    try {
      const response = await apiClient.get('/auth/google/callback');
      
      if (response.success) {
        return {
          user: response.data.user,
          tokens: response.data.tokens
        };
      } else {
        throw new Error(typeof response.error === 'string' ? response.error : 'Authentication failed');
      }
    } catch (error) {
      console.error('OAuth callback failed:', error);
      throw new Error('Authentication failed');
    }
  }

  // Get current user profile
  static async getProfile(): Promise<User> {
    try {
      const response = await apiClient.get('/auth/profile');
      
      if (response.success) {
        return response.data.user;
      } else {
        throw new Error(typeof response.error === 'string' ? response.error : 'Failed to get profile');
      }
    } catch (error) {
      console.error('Get profile failed:', error);
      throw new Error('Failed to get profile');
    }
  }

  // Update user profile
  static async updateProfile(updates: Partial<User>): Promise<User> {
    try {
      const response = await apiClient.put('/auth/profile', updates);
      
      if (response.success) {
        return response.data.user;
      } else {
        throw new Error(typeof response.error === 'string' ? response.error : 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update profile failed:', error);
      throw new Error('Failed to update profile');
    }
  }

  // Logout user
  static async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed:', error);
      // Continue with logout even if API call fails
    }
  }

  // Delete user account
  static async deleteAccount(): Promise<void> {
    try {
      const response = await apiClient.delete('/auth/account');
      
      if (!response.success) {
        throw new Error(typeof response.error === 'string' ? response.error : 'Failed to delete account');
      }
    } catch (error) {
      console.error('Delete account failed:', error);
      throw new Error('Failed to delete account');
    }
  }

  // Refresh access token
  static async refreshToken(refreshToken: string): Promise<AuthTokens> {
    try {
      const response = await apiClient.post('/auth/refresh', { refreshToken });
      
      if (response.success) {
        return response.data.tokens;
      } else {
        throw new Error(typeof response.error === 'string' ? response.error : 'Token refresh failed');
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw new Error('Token refresh failed');
    }
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    const accessToken = localStorage.getItem('accessToken');
    return !!accessToken;
  }

  // Get stored tokens
  static getTokens(): AuthTokens | null {
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (accessToken && refreshToken) {
      return { accessToken, refreshToken };
    }
    
    return null;
  }

  // Clear stored tokens
  static clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}
