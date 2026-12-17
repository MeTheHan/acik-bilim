export const SITE_NAME = 'Açık Bilim';
export const GITHUB_REPO = 'https://github.com/MeTheHan/acik-bilim';
export const GITHUB_ORG = 'https://github.com/MeTheHan';

export function url(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
