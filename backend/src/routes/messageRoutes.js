import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createId, readDb, updateDb } from '../utils/store.js';

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const entry = {
      id: createId('msg'),
      name: String(name).trim().slice(0, 100),
      email: String(email).trim().slice(0, 120),
      subject: String(subject || 'Project Inquiry').trim().slice(0, 140),
      message: String(message).trim().slice(0, 3000),
      read: false,
      createdAt: new Date().toISOString(),
    };

    await updateDb((db) => {
      db.messages.unshift(entry);
      return db;
    });

    return res.status(201).json({ success: true, id: entry.id });
  } catch (err) {
    return next(err);
  }
});

router.get('/', requireAuth, async (_req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.messages);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { read } = req.body || {};
    let updated = null;

    await updateDb((db) => {
      const idx = db.messages.findIndex((m) => m.id === id);
      if (idx === -1) {
        const err = new Error('Message not found.');
        err.statusCode = 404;
        throw err;
      }
      updated = { ...db.messages[idx], read: Boolean(read) };
      db.messages[idx] = updated;
      return db;
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    await updateDb((db) => {
      const exists = db.messages.some((m) => m.id === id);
      if (!exists) {
        const err = new Error('Message not found.');
        err.statusCode = 404;
        throw err;
      }
      db.messages = db.messages.filter((m) => m.id !== id);
      return db;
    });
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
