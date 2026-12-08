import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    subject: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
    inquiryType: {
      type: String,
      enum: ['Full-Time Role', 'Freelance Project', 'Collaboration', 'General Hello'],
      default: 'Freelance Project'
    },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new'
    }
  },
  { timestamps: true }
);

export const Message = mongoose.model('Message', messageSchema);
