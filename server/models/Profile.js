import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    handle: { type: String, trim: true },
    headline: { type: String, required: true, trim: true },
    roles: [{ type: String, trim: true }],
    bio: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    phone: { type: String, trim: true },
    availability: { type: String, trim: true },
    email: { type: String, trim: true },
    avatarUrl: { type: String, default: '/images/profile.jpg' },
    resumeUrl: { type: String, default: '#contact' },
    socials: {
      github: String,
      linkedin: String,
      twitter: String,
      email: String
    },
    highlights: [
      {
        label: String,
        value: String,
        detail: String
      }
    ],
    skills: [
      {
        name: String,
        category: String,
        level: Number
      }
    ],
    skillGroups: [
      {
        title: String,
        items: [String]
      }
    ],
    coursework: [{ type: String, trim: true }],
    softSkills: [{ type: String, trim: true }],
    languagesKnown: [{ type: String, trim: true }],
    certifications: [
      {
        title: String,
        issuer: String,
        period: String,
        badge: String,
        summary: String
      }
    ],
    experience: [
      {
        period: String,
        role: String,
        company: String,
        summary: String,
        stack: [String]
      }
    ]
  },
  { timestamps: true }
);

export const Profile = mongoose.model('Profile', profileSchema);
