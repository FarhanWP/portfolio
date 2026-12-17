import { createCrudRouter } from '../utils/collectionRouter.js';

function sanitizeSkill(body, existing = {}) {
  const name = body.name !== undefined ? String(body.name).trim() : existing.name;
  if (!name) {
    const err = new Error('Skill name is required.');
    err.statusCode = 400;
    throw err;
  }

  const rawLevel = body.level !== undefined ? Number(body.level) : (existing.level ?? 85);
  const level = Math.min(100, Math.max(10, Number.isFinite(rawLevel) ? rawLevel : 85));

  return {
    name,
    category: body.category !== undefined ? String(body.category).trim() : (existing.category || 'Frontend'),
    level,
    summary: body.summary !== undefined ? String(body.summary).trim() : (existing.summary || ''),
  };
}

export default createCrudRouter({
  collectionKey: 'skills',
  idPrefix: 'sk',
  sanitizeCreate: (body) => sanitizeSkill(body),
  sanitizeUpdate: (body, existing) => sanitizeSkill(body, existing),
});
