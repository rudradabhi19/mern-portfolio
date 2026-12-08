import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  isMongoReady,
  readFallbackStore,
  writeFallbackStore
} from '../config/db.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Message } from '../models/Message.js';
import { Stats } from '../models/Stats.js';
import {
  defaultProfile,
  defaultProjects,
  defaultStats
} from '../data/seedData.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many messages sent recently. Please try again in a few minutes.'
  }
});

async function ensureMongoSeeded() {
  let profile = await Profile.findOne().lean();
  if (!profile) {
    profile = (await Profile.create(defaultProfile)).toObject();
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(defaultProjects);
  }

  let stats = await Stats.findOne({ key: 'global' });
  if (!stats) {
    stats = await Stats.create(defaultStats);
  }

  return { profile, stats };
}

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    database: isMongoReady() ? 'mongodb' : 'json-fallback',
    timestamp: new Date().toISOString()
  });
});

router.get('/portfolio', async (_req, res) => {
  try {
    if (isMongoReady()) {
      const { profile } = await ensureMongoSeeded();
      const stats = await Stats.findOneAndUpdate(
        { key: 'global' },
        { $inc: { totalVisits: 1 } },
        { new: true, upsert: true }
      ).lean();
      const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();

      return res.json({
        source: 'mongodb',
        profile,
        projects,
        stats
      });
    }

    const store = await readFallbackStore();
    store.stats.totalVisits = (store.stats.totalVisits || 1000) + 1;
    await writeFallbackStore(store);

    return res.json({
      source: 'json-fallback',
      profile: store.profile,
      projects: [...store.projects].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
      stats: store.stats
    });
  } catch (err) {
    console.error('[GET /api/portfolio]', err);
    return res.status(500).json({ error: 'Unable to load portfolio data.' });
  }
});

router.get('/projects', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};

    if (isMongoReady()) {
      await ensureMongoSeeded();
      const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
      return res.json({ projects });
    }

    const store = await readFallbackStore();
    const projects = store.projects
      .filter((item) => !filter.category || item.category === filter.category)
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    return res.json({ projects });
  } catch (err) {
    console.error('[GET /api/projects]', err);
    return res.status(500).json({ error: 'Unable to fetch projects.' });
  }
});

router.post('/projects/:id/like', async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoReady()) {
      const updated = await Project.findByIdAndUpdate(
        id,
        { $inc: { likes: 1 } },
        { new: true }
      ).lean();
      if (!updated) {
        return res.status(404).json({ error: 'Project not found.' });
      }
      return res.json({ project: updated });
    }

    const store = await readFallbackStore();
    const target = store.projects.find((p) => p._id === id || p.slug === id);
    if (!target) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    target.likes = (target.likes || 0) + 1;
    await writeFallbackStore(store);
    return res.json({ project: target });
  } catch (err) {
    console.error('[POST /api/projects/:id/like]', err);
    return res.status(500).json({ error: 'Failed to update project appreciation.' });
  }
});

router.post('/stats/like', async (_req, res) => {
  try {
    if (isMongoReady()) {
      const stats = await Stats.findOneAndUpdate(
        { key: 'global' },
        { $inc: { profileLikes: 1 } },
        { new: true, upsert: true }
      ).lean();
      return res.json({ stats });
    }

    const store = await readFallbackStore();
    store.stats.profileLikes = (store.stats.profileLikes || 128) + 1;
    await writeFallbackStore(store);
    return res.json({ stats: store.stats });
  } catch (err) {
    console.error('[POST /api/stats/like]', err);
    return res.status(500).json({ error: 'Failed to update profile likes.' });
  }
});

router.post('/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, inquiryType, message, companyWebsite } = req.body ?? {};

    // Silent honeypot check for spam bots
    if (companyWebsite && String(companyWebsite).trim().length > 0) {
      return res.status(201).json({
        ok: true,
        message: 'Thank you! Your message has been received.'
      });
    }

    const trimmedName = String(name ?? '').trim();
    const trimmedEmail = String(email ?? '').trim().toLowerCase();
    const trimmedSubject = String(subject ?? '').trim();
    const trimmedMessage = String(message ?? '').trim();
    const allowedTypes = ['Full-Time Role', 'Freelance Project', 'Collaboration', 'General Hello'];
    const safeType = allowedTypes.includes(inquiryType) ? inquiryType : 'Freelance Project';

    if (trimmedName.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (trimmedSubject.length < 2) {
      return res.status(400).json({ error: 'Please provide a short subject.' });
    }
    if (trimmedMessage.length < 10) {
      return res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
    }

    if (isMongoReady()) {
      const created = await Message.create({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        inquiryType: safeType,
        message: trimmedMessage
      });
      return res.status(201).json({
        ok: true,
        id: created._id,
        message: 'Message saved to MongoDB! I will get back to you soon.'
      });
    }

    const store = await readFallbackStore();
    const entry = {
      _id: `msg_${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      inquiryType: safeType,
      message: trimmedMessage,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    store.messages.unshift(entry);
    await writeFallbackStore(store);

    return res.status(201).json({
      ok: true,
      id: entry._id,
      message: 'Message saved! I will get back to you soon.'
    });
  } catch (err) {
    console.error('[POST /api/contact]', err);
    return res.status(500).json({ error: 'Could not send your message right now.' });
  }
});

router.get('/contact', async (_req, res) => {
  try {
    if (isMongoReady()) {
      const messages = await Message.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .select('name subject inquiryType createdAt status')
        .lean();
      return res.json({ count: messages.length, messages });
    }

    const store = await readFallbackStore();
    const messages = store.messages.slice(0, 20).map(({ _id, name, subject, inquiryType, createdAt, status }) => ({
      _id,
      name,
      subject,
      inquiryType,
      createdAt,
      status
    }));
    return res.json({ count: store.messages.length, messages });
  } catch (err) {
    console.error('[GET /api/contact]', err);
    return res.status(500).json({ error: 'Unable to fetch recent inquiries.' });
  }
});

export default router;
