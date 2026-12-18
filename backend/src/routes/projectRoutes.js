import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createId, readDb, updateDb } from '../utils/store.js';

const router = express.Router();

function toSlug(title = '') {
  return String(title)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `project-${Date.now()}`;
}

function normalizeStringArray(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeImageArray(val, fallbackCover = '') {
  let list = [];
  if (Array.isArray(val)) {
    list = val.map((v) => String(v).trim()).filter(Boolean);
  } else if (typeof val === 'string') {
    list = val
      .split(/[\n,]+/)
      .map((v) => v.trim())
      .filter(Boolean);
  }
  if (list.length === 0 && fallbackCover) {
    list = [fallbackCover];
  }
  return list;
}

router.get('/slug/:slug', async (req, res, next) => {
  try {
    const db = await readDb();
    const published = [...db.projects]
      .filter((p) => p.published !== false)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    const index = published.findIndex((p) => p.slug === req.params.slug);
    if (index === -1) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    const project = published[index];
    const prevProject = index > 0 ? published[index - 1] : null;
    const nextProject = index < published.length - 1 ? published[index + 1] : null;
    const relatedProjects = published
      .filter((p) => p.id !== project.id && p.category === project.category)
      .slice(0, 3);

    return res.json({
      project,
      prevProject,
      nextProject,
      relatedProjects,
      portfolioPage: db.portfolioPage,
      profile: db.profile,
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/', requireAuth, async (_req, res, next) => {
  try {
    const db = await readDb();
    const sorted = [...db.projects].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    res.json(sorted);
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const b = req.body || {};
    if (!b.title || !String(b.title).trim()) {
      return res.status(400).json({ error: 'Project title is required.' });
    }

    const rawCover = String(b.coverImage || '').trim();
    const images = normalizeImageArray(b.images, rawCover || '/uploads/cover-pulsegrid.svg');
    const coverImage = rawCover || images[0] || '/uploads/cover-pulsegrid.svg';

    const project = {
      id: createId('proj'),
      slug: toSlug(b.slug || b.title),
      title: String(b.title).trim(),
      category: String(b.category || 'WordPress Website').trim(),
      clientLabel: String(b.clientLabel || 'Client Project').trim(),
      year: String(b.year || new Date().getFullYear()).trim(),
      featured: b.featured !== false,
      published: b.published !== false,
      order: Number.isFinite(Number(b.order)) ? Number(b.order) : 1,
      coverImage,
      images,
      imageCaption: String(b.imageCaption || '').trim(),
      accentColor: String(b.accentColor || '#4563f5').trim(),
      tagline: String(b.tagline || '').trim(),
      summary: String(b.summary || '').trim(),
      challenge: String(b.challenge || '').trim(),
      solution: String(b.solution || '').trim(),
      architecture: String(b.architecture || b.solution || '').trim(),
      impactMetrics: normalizeStringArray(b.impactMetrics),
      techStack: normalizeStringArray(b.techStack),
      liveUrl: String(b.liveUrl || '').trim(),
      repoUrl: String(b.repoUrl || '').trim(),
      createdAt: new Date().toISOString(),
    };

    await updateDb((db) => {
      db.projects.unshift(project);
      return db;
    });

    return res.status(201).json(project);
  } catch (err) {
    return next(err);
  }
});

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const b = req.body || {};
    let updated = null;

    await updateDb((db) => {
      const idx = db.projects.findIndex((p) => p.id === id);
      if (idx === -1) {
        const err = new Error('Project not found.');
        err.statusCode = 404;
        throw err;
      }

      const prev = db.projects[idx];
      const nextCover = b.coverImage !== undefined ? String(b.coverImage).trim() : prev.coverImage;
      const nextImages =
        b.images !== undefined
          ? normalizeImageArray(b.images, nextCover)
          : prev.images || (nextCover ? [nextCover] : []);

      updated = {
        ...prev,
        ...b,
        id,
        title: b.title !== undefined ? String(b.title).trim() : prev.title,
        slug: b.slug ? toSlug(b.slug) : prev.slug,
        clientLabel:
          b.clientLabel !== undefined
            ? String(b.clientLabel).trim() || 'Client Project'
            : prev.clientLabel || 'Client Project',
        order: b.order !== undefined ? Number(b.order) : prev.order,
        coverImage: nextCover || nextImages[0] || prev.coverImage,
        images: nextImages,
        impactMetrics:
          b.impactMetrics !== undefined
            ? normalizeStringArray(b.impactMetrics)
            : prev.impactMetrics,
        techStack:
          b.techStack !== undefined ? normalizeStringArray(b.techStack) : prev.techStack,
      };
      db.projects[idx] = updated;
      return db;
    });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    await updateDb((db) => {
      const exists = db.projects.some((p) => p.id === id);
      if (!exists) {
        const err = new Error('Project not found.');
        err.statusCode = 404;
        throw err;
      }
      db.projects = db.projects.filter((p) => p.id !== id);
      return db;
    });
    return res.json({ deleted: true, id });
  } catch (err) {
    return next(err);
  }
});

export default router;
