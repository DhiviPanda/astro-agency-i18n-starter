import type { Locale } from '../i18n/index.ts';

const WP_MODE = import.meta.env.WP_MODE === 'true';
const WP_API_URL = import.meta.env.WP_API_URL;

export async function getSiteContent(locale: Locale) {
  if (WP_MODE) return fetchFromWP(locale);
  return fetchFromMock(locale);
}

async function fetchFromMock(locale: Locale) {
  const data = await import(`../data/mock/${locale}.json`);
  return data.default;
}

async function fetchFromWP(locale: Locale) {
  // Cuando WP_MODE=true conecta a Polylang REST API
  // Requiere snippet en functions.php — ver README
  const pages = await fetch(`${WP_API_URL}/pages?lang=${locale}&slug=home&_embed`).then(r => r.json());
  const home = pages[0];
  return home?.acf ?? (await fetchFromMock(locale));
}
