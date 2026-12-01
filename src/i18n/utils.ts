import { getRelativeLocaleUrl } from 'astro:i18n';
import { langs, type Lang } from './ui';

/** Ruta de la página de inicio en cada idioma (respeta `base`). */
export function homeUrl(lang: Lang): string {
  return getRelativeLocaleUrl(lang);
}

/** Enlaces alternos para <link rel="alternate" hreflang>. */
export function alternateUrls(site: URL | undefined) {
  return langs.map((lang) => ({
    lang,
    href: site ? new URL(homeUrl(lang), site).href : homeUrl(lang),
  }));
}

/** Une `import.meta.env.BASE_URL` con una ruta de /public. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
