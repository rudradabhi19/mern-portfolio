import mongoose from 'mongoose';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultProfile, defaultProjects, defaultStats } from '../data/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FALLBACK_PATH = path.join(__dirname, '..', 'data', 'fallback-store.json');

let mongoConnected = false;

export function isMongoReady() {
  return mongoConnected && mongoose.connection.readyState === 1;
}

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/turtle_portfolio';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500
    });
    mongoConnected = true;
    console.log(`[DB] Connected to MongoDB at ${uri}`);
  } catch (err) {
    mongoConnected = false;
    console.warn(
      `[DB] MongoDB not reachable (${err.message}). Running with local JSON persistence fallback at server/data/fallback-store.json.`
    );
    await ensureFallbackStore();
  }
}

export async function ensureFallbackStore() {
  try {
    await fs.access(FALLBACK_PATH);
  } catch {
    const initial = {
      profile: { ...defaultProfile },
      projects: defaultProjects.map((p, idx) => ({
        ...p,
        _id: `proj_${idx + 1}`,
        createdAt: new Date().toISOString()
      })),
      stats: { ...defaultStats },
      messages: []
    };
    await fs.writeFile(FALLBACK_PATH, JSON.stringify(initial, null, 2), 'utf8');
  }
}

export async function readFallbackStore() {
  await ensureFallbackStore();
  const raw = await fs.readFile(FALLBACK_PATH, 'utf8');
  return JSON.parse(raw);
}

export async function writeFallbackStore(data) {
  await fs.writeFile(FALLBACK_PATH, JSON.stringify(data, null, 2), 'utf8');
}
