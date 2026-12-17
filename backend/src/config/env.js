import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is required. Set it in backend/.env.`);
  }
  return value;
}

const jwtSecret = requireEnv('JWT_SECRET');
const adminEmail = requireEnv('ADMIN_EMAIL');
const adminPassword = requireEnv('ADMIN_PASSWORD');

if (jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters long.');
}

if (adminPassword.length < 12) {
  throw new Error('ADMIN_PASSWORD must be at least 12 characters long.');
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  jwtSecret,
  adminEmail,
  adminPassword,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  nodeEnv: process.env.NODE_ENV || 'development',
};
