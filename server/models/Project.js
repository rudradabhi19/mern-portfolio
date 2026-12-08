import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: {
      type: String,
      required: true,
      enum: ['Full-Stack', 'Frontend', 'Java & OOP', 'Backend'],
      default: 'Full-Stack'
    },
    tagline: { type: String, required: true, trim: true, maxlength: 220 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    highlights: [{ type: String, trim: true }],
    techStack: [{ type: String, trim: true }],
    metrics: { type: String, trim: true },
    liveUrl: { type: String, trim: true },
    repoUrl: { type: String, trim: true },
    accentTone: {
      type: String,
      enum: ['teal', 'mint', 'cream', 'slate'],
      default: 'teal'
    },
    featured: { type: Boolean, default: false },
    likes: { type: Number, default: 0, min: 0 },
    order: { type: Number, default: 99 }
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
