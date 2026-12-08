/** Prefix an on-site path with the GitHub Pages base. External URLs pass through. */
export function withBase(path: string): string {
  if (/^https?:\/\//.test(path)) return path;

  const base = import.meta.env.BASE_URL;
  if (path === '/' || path === '') return base;

  let trimmed = path.startsWith('/') ? path.slice(1) : path;
  const isFile = /\.[a-z0-9]+$/i.test(trimmed);
  if (!isFile && !trimmed.endsWith('/')) trimmed += '/';
  return `${base}${trimmed}`;
}

export function isCurrent(href: string, pathname: string): boolean {
  const current = pathname.replace(/\/$/, '') || '/';
  const target = withBase(href).replace(/\/$/, '') || '/';
  return current === target;
}
