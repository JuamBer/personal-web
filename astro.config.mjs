// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const DEFAULT = 'es';
const LANGS = ['es', 'en', 'ca', 'fr', 'it', 'pt', 'nl', 'de', 'no'];

// Paths of the previous Angular site, so existing links and search results still land here.
const OLD_PAGES = ['home', 'projects', 'certificates'];
/** @type {Record<string, string>} */
const redirects = { '/es': '/' };
for (const page of OLD_PAGES) {
  redirects[`/${page}`] = '/';
  for (const lang of LANGS) redirects[`/${lang}/${page}`] = lang === DEFAULT ? '/' : `/${lang}/`;
}

export default defineConfig({
  site: 'https://juamber.com',
  trailingSlash: 'ignore',
  redirects,
  integrations: [
    sitemap({
      i18n: { defaultLocale: DEFAULT, locales: Object.fromEntries(LANGS.map((l) => [l, l])) },
    }),
  ],
});
