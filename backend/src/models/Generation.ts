import mongoose, { Document, Schema } from 'mongoose';

export interface IGeneration extends Document {
  userId: mongoose.Types.ObjectId;
  cutoutId?: mongoose.Types.ObjectId;
  prompt: string;
  baseImageUrl?: string;
  generatedImageUrl: string;
  modelName: string;
  cost: number;
  status: 'pending' | 'completed' | 'failed';
  error?: string;
  metadata: {
    generationTime: number;
    imageSize: number;
    quality: 'standard' | 'high';
    apiProvider: string;
    requestId?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const GenerationSchema = new Schema<IGeneration>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  cutoutId: {
    type: Schema.Types.ObjectId,
    ref: 'Cutout',
    index: true
  },
  prompt: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  baseImageUrl: {
    type: String,
    trim: true
  },
  generatedImageUrl: {
    type: String,
    required: true,
    trim: true
  },
  modelName: {
    type: String,
    required: true,
    trim: true
  },
  cost: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  error: {
    type: String,
    trim: true
  },
  metadata: {
    generationTime: {
      type: Number,
      required: true,
      min: 0
    },
    imageSize: {
      type: Number,
      required: true,
      min: 0
    },
    quality: {
      type: String,
      enum: ['standard', 'high'],
      default: 'standard'
    },
    apiProvider: {
      type: String,
      required: true,
      trim: true
    },
    requestId: {
      type: String,
      trim: true
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
GenerationSchema.index({ userId: 1, createdAt: -1 });
GenerationSchema.index({ status: 1 });
GenerationSchema.index({ modelName: 1 });
GenerationSchema.index({ createdAt: -1 });

// Virtual for user
GenerationSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

// Virtual for cutout
GenerationSchema.virtual('cutout', {
  ref: 'Cutout',
  localField: 'cutoutId',
  foreignField: '_id',
  justOne: true
});

// Static methods
GenerationSchema.statics.getUserStats = function(userId: mongoose.Types.ObjectId) {
  return this.aggregate([
    { $match: { userId } },
    {
      $group: {
        _id: null,
        totalGenerations: { $sum: 1 },
        totalCost: { $sum: '$cost' },
        completedGenerations: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
        },
        failedGenerations: {
          $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
        },
        averageGenerationTime: { $avg: '$metadata.generationTime' }
      }
    }
  ]);
};

export const Generation = mongoose.model<IGeneration>('Generation', GenerationSchema);
