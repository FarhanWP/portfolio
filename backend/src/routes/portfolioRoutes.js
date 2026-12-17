import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { readDb, updateDb } from '../utils/store.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const db = await readDb();
    const publishedProjects = [...db.projects]
      .filter((p) => p.published !== false)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    res.json({
      profile: db.profile,
      projects: publishedProjects,
      skills: db.skills,
      experiences: db.experiences,
    });
  } catch (err) {
    next(err);
  }
});

router.put('/profile', requireAuth, async (req, res, next) => {
  try {
    const incoming = req.body || {};
    let savedProfile = null;

    await updateDb((db) => {
      const nextMarquee = Array.isArray(incoming.marqueeItems)
        ? incoming.marqueeItems.map((item) => String(item).trim()).filter(Boolean)
        : db.profile.marqueeItems;

      savedProfile = {
        ...db.profile,
        ...incoming,
        marqueeItems: nextMarquee,
        isAvailable:
          typeof incoming.isAvailable === 'boolean'
            ? incoming.isAvailable
            : db.profile.isAvailable,
      };
      db.profile = savedProfile;
      return db;
    });

    res.json(savedProfile);
  } catch (err) {
    next(err);
  }
});

export default router;
