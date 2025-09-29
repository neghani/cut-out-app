import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { generateService } from '@/services/generateService';
import { GenerateImageRequest, GenerateImageResponse } from '@/types';

interface GenerateState {
  // Generation state
  isGenerating: boolean;
  generationProgress: number;
  currentGeneration: GenerateImageResponse | null;
  generationError: string | null;
  
  // Generation history
  generationHistory: GenerateImageResponse[];
  
  // Actions
  generateImage: (request: GenerateImageRequest) => Promise<void>;
  generateVariation: (imageUrl: string, prompt: string, variationStrength?: number) => Promise<void>;
  clearGeneration: () => void;
  clearError: () => void;
  addToHistory: (generation: GenerateImageResponse) => void;
  clearHistory: () => void;
}

export const useGenerateStore = create<GenerateState>()(
  devtools(
    (set, get) => ({
      // Initial state
      isGenerating: false,
      generationProgress: 0,
      currentGeneration: null,
      generationError: null,
      generationHistory: [],

      // Actions
      generateImage: async (request: GenerateImageRequest) => {
        set({ 
          isGenerating: true, 
          generationError: null, 
          generationProgress: 0 
        });

        try {
          // Simulate progress updates
          const progressInterval = setInterval(() => {
            set((state) => ({
              generationProgress: Math.min(state.generationProgress + 10, 90)
            }));
          }, 500);

          const result = await generateService.generateImage(request);
          
          clearInterval(progressInterval);
          
          set({
            isGenerating: false,
            generationProgress: 100,
            currentGeneration: result,
            generationError: null
          });

          // Add to history
          get().addToHistory(result);

        } catch (error) {
          set({
            isGenerating: false,
            generationProgress: 0,
            generationError: error instanceof Error ? error.message : 'Generation failed'
          });
        }
      },

      generateVariation: async (imageUrl: string, prompt: string, variationStrength: number = 0.5) => {
        set({ 
          isGenerating: true, 
          generationError: null, 
          generationProgress: 0 
        });

        try {
          // Simulate progress updates
          const progressInterval = setInterval(() => {
            set((state) => ({
              generationProgress: Math.min(state.generationProgress + 15, 90)
            }));
          }, 300);

          const result = await generateService.generateVariation(imageUrl, prompt, variationStrength);
          
          clearInterval(progressInterval);
          
          set({
            isGenerating: false,
            generationProgress: 100,
            currentGeneration: result,
            generationError: null
          });

          // Add to history
          get().addToHistory(result);

        } catch (error) {
          set({
            isGenerating: false,
            generationProgress: 0,
            generationError: error instanceof Error ? error.message : 'Variation generation failed'
          });
        }
      },

      clearGeneration: () => {
        set({
          currentGeneration: null,
          generationError: null,
          generationProgress: 0
        });
      },

      clearError: () => {
        set({ generationError: null });
      },

      addToHistory: (generation: GenerateImageResponse) => {
        set((state) => ({
          generationHistory: [generation, ...state.generationHistory].slice(0, 50) // Keep last 50
        }));
      },

      clearHistory: () => {
        set({ generationHistory: [] });
      }
    }),
    {
      name: 'generate-store',
    }
  )
);

