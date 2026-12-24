/**
 * Joins a relative path onto Vite's configured BASE_URL (`/HalcyonShadow/`).
 * Ensures every link works cleanly in local dev and on GitHub Pages subpaths.
 */
export function withBase(path = '') {
  const base = import.meta.env.BASE_URL || '/HalcyonShadow/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
