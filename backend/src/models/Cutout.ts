import mongoose, { Document, Schema } from 'mongoose';

export interface ICutout extends Document {
  userId: mongoose.Types.ObjectId;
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
    comments: number;
  };
  metadata: {
    generationTime: number;
    model: string;
    cost: number;
    imageSize: number;
    quality: 'standard' | 'high';
  };
  createdAt: Date;
  updatedAt: Date;
}

const CutoutSchema = new Schema<ICutout>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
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
  cloudinaryPublicId: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  isPublic: {
    type: Boolean,
    default: true,
    index: true
  },
  engagement: {
    likes: {
      type: Number,
      default: 0,
      min: 0
    },
    shares: {
      type: Number,
      default: 0,
      min: 0
    },
    views: {
      type: Number,
      default: 0,
      min: 0
    },
    comments: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  metadata: {
    generationTime: {
      type: Number,
      required: true,
      min: 0
    },
    model: {
      type: String,
      required: true,
      trim: true
    },
    cost: {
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
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
CutoutSchema.index({ userId: 1, createdAt: -1 });
CutoutSchema.index({ isPublic: 1, createdAt: -1 });
CutoutSchema.index({ tags: 1 });
CutoutSchema.index({ 'engagement.likes': -1 });
CutoutSchema.index({ 'engagement.shares': -1 });
CutoutSchema.index({ 'engagement.views': -1 });
CutoutSchema.index({ title: 'text', prompt: 'text' }); // Text search

// Virtual for user
CutoutSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true
});

// Methods
CutoutSchema.methods.incrementEngagement = function(field: 'likes' | 'shares' | 'views' | 'comments') {
  this.engagement[field] += 1;
  return this.save();
};

CutoutSchema.methods.decrementEngagement = function(field: 'likes' | 'shares' | 'views' | 'comments') {
  this.engagement[field] = Math.max(0, this.engagement[field] - 1);
  return this.save();
};

export const Cutout = mongoose.model<ICutout>('Cutout', CutoutSchema);
