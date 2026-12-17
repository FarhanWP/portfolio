import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createId, updateDb } from '../utils/store.js';

export function createCrudRouter({ collectionKey, idPrefix, sanitizeCreate, sanitizeUpdate }) {
  const router = express.Router();

  router.post('/', requireAuth, async (req, res, next) => {
    try {
      const payload = sanitizeCreate(req.body || {});
      const item = { id: createId(idPrefix), ...payload };

      await updateDb((db) => {
        db[collectionKey].unshift(item);
        return db;
      });

      res.status(201).json(item);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', requireAuth, async (req, res, next) => {
    try {
      const { id } = req.params;
      let updatedItem = null;

      await updateDb((db) => {
        const idx = db[collectionKey].findIndex((entry) => entry.id === id);
        if (idx === -1) {
          const error = new Error(`${collectionKey} item not found.`);
          error.statusCode = 404;
          throw error;
        }
        updatedItem = {
          ...db[collectionKey][idx],
          ...sanitizeUpdate(req.body || {}, db[collectionKey][idx]),
          id,
        };
        db[collectionKey][idx] = updatedItem;
        return db;
      });

      res.json(updatedItem);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', requireAuth, async (req, res, next) => {
    try {
      const { id } = req.params;
      await updateDb((db) => {
        const exists = db[collectionKey].some((entry) => entry.id === id);
        if (!exists) {
          const error = new Error(`${collectionKey} item not found.`);
          error.statusCode = 404;
          throw error;
        }
        db[collectionKey] = db[collectionKey].filter((entry) => entry.id !== id);
        return db;
      });

      res.json({ deleted: true, id });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
