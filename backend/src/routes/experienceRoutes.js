import { createCrudRouter } from '../utils/collectionRouter.js';

function normalizeHighlights(val, fallback = []) {
  if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return fallback;
}

function sanitizeExperience(body, existing = {}) {
  const role = body.role !== undefined ? String(body.role).trim() : existing.role;
  const company = body.company !== undefined ? String(body.company).trim() : existing.company;

  if (!role || !company) {
    const err = new Error('Role and company are required.');
    err.statusCode = 400;
    throw err;
  }

  return {
    period: body.period !== undefined ? String(body.period).trim() : (existing.period || '2025'),
    role,
    company,
    location: body.location !== undefined ? String(body.location).trim() : (existing.location || 'Remote'),
    description: body.description !== undefined ? String(body.description).trim() : (existing.description || ''),
    highlights:
      body.highlights !== undefined
        ? normalizeHighlights(body.highlights)
        : (existing.highlights || []),
  };
}

export default createCrudRouter({
  collectionKey: 'experiences',
  idPrefix: 'exp',
  sanitizeCreate: (body) => sanitizeExperience(body),
  sanitizeUpdate: (body, existing) => sanitizeExperience(body, existing),
});
