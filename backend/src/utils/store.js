import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { createInitialSeed } from '../data/seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '../data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

let writeQueue = Promise.resolve();

async function ensureDbExists() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    const initialData = createInitialSeed();
    await atomicWrite(initialData);
  }
}

async function atomicWrite(data) {
  const tempPath = `${DB_PATH}.tmp`;
  const json = JSON.stringify(data, null, 2);
  await fs.writeFile(tempPath, json, 'utf-8');
  await fs.rename(tempPath, DB_PATH);
}

export async function readDb() {
  await ensureDbExists();
  const raw = await fs.readFile(DB_PATH, 'utf-8');
  const parsed = JSON.parse(raw);
  const initial = createInitialSeed();

  const normalizedProjects = Array.isArray(parsed.projects)
    ? parsed.projects.map((p) => {
        const images =
          Array.isArray(p.images) && p.images.length > 0
            ? p.images.filter(Boolean)
            : p.coverImage
              ? [p.coverImage]
              : [];
        return {
          ...p,
          clientLabel: p.clientLabel || 'Client Project',
          coverImage: p.coverImage || images[0] || '/uploads/cover-pulsegrid.svg',
          images,
        };
      })
    : [];

  return {
    ...parsed,
    profile: {
      ...initial.profile,
      ...(parsed.profile || {}),
    },
    portfolioPage: {
      ...initial.portfolioPage,
      ...(parsed.portfolioPage || {}),
    },
    aboutPage: {
      ...initial.aboutPage,
      ...(parsed.aboutPage || {}),
    },
    projects: normalizedProjects,
  };
}

export function updateDb(mutator) {
  const task = writeQueue.then(async () => {
    const current = await readDb();
    const next = await mutator(structuredClone(current));
    await atomicWrite(next);
    return next;
  });

  writeQueue = task.catch(() => {});
  return task;
}

export function createId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
