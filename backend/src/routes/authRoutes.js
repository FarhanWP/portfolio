import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { requireAuth } from '../middleware/auth.js';
import { readDb, updateDb } from '../utils/store.js';

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const db = await readDb();
    const isMatch =
      db.admin.email.toLowerCase() === String(email).trim().toLowerCase() &&
      bcrypt.compareSync(String(password), db.admin.passwordHash);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: db.admin.id, email: db.admin.email, name: db.admin.name },
      env.jwtSecret,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      admin: { id: db.admin.id, name: db.admin.name, email: db.admin.email },
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const db = await readDb();
    return res.json({
      admin: { id: db.admin.id, name: db.admin.name, email: db.admin.email },
    });
  } catch (err) {
    return next(err);
  }
});

router.put('/password', requireAuth, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return res.status(400).json({
        error: 'Current password and a new password (min 6 chars) are required.',
      });
    }

    await updateDb((db) => {
      if (!bcrypt.compareSync(String(currentPassword), db.admin.passwordHash)) {
        const err = new Error('Current password is incorrect.');
        err.statusCode = 400;
        throw err;
      }
      db.admin.passwordHash = bcrypt.hashSync(String(newPassword), 10);
      db.admin.updatedAt = new Date().toISOString();
      return db;
    });

    return res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
