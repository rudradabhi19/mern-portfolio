import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Profile } from './models/Profile.js';
import { Project } from './models/Project.js';
import { Stats } from './models/Stats.js';
import { defaultProfile, defaultProjects, defaultStats } from './data/seedData.js';

dotenv.config();

async function seedDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/turtle_portfolio';
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });

  await Profile.deleteMany({});
  await Project.deleteMany({});
  await Stats.deleteMany({});

  await Profile.create(defaultProfile);
  await Project.insertMany(defaultProjects);
  await Stats.create(defaultStats);

  console.log(`[Seed] Populated MongoDB (${uri}) with profile, ${defaultProjects.length} projects, and stats.`);
  await mongoose.disconnect();
}

seedDatabase().catch((err) => {
  console.error('[Seed] Failed:', err.message);
  process.exit(1);
});
