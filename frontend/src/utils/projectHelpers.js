export function getProjectImages(project) {
  if (!project) return [];
  const raw = Array.isArray(project.images) ? project.images : [];
  const combined = [project.coverImage, ...raw].filter(Boolean);
  return Array.from(new Set(combined));
}

export function getDisplayDomain(url = '') {
  if (!url) return 'preview.local';
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] || 'preview.local';
  }
}
