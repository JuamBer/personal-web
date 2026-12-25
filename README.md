# juamber.com

Personal page of Juan Sáez García. A static [Astro](https://astro.build) site with no backend, in nine languages, published on GitHub Pages.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type check and build to dist/
npm run preview   # serve dist/
```

The project stays on Astro 6 for now. Astro 7's compiler is an unsigned Windows file, which Smart App Control can block ("Cannot find native binding").

## Where to change things

| What | File |
| --- | --- |
| Texts | `src/i18n/<language>.ts` |
| Email, links and technologies | `src/site.ts` |
| Work and company cards (colours, logos, dates) | `src/pages/[...lang].astro` |
| JS logo | `public/favicon.svg`; `favicon-96.png` and `apple-touch-icon.png` are exports of it |
| Page structure | `src/pages/[...lang].astro` |
| Colours and layout | `src/styles.css` |
| Portrait | `src/assets/juan.jpg`, and `public/og.jpg` for link previews (1200×630) |

To add a language, copy `src/i18n/en.ts`, register it in `src/i18n/index.ts` and add its code to `LANGS` in `astro.config.mjs`.

Spanish is at `/` and the others at `/<language>/`. A first visit to `/` goes to the browser's language; choosing one in the menu is remembered.

## Publishing

`.github/workflows/deploy.yml` builds the site on every push to `master` and puts the result in the `gh-pages` branch, which GitHub Pages serves at `juamber.com`. Don't edit `gh-pages` by hand: each deploy replaces it. `public/.nojekyll` must stay, or Pages leaves out the `_astro` folder with the styles and images.

The previous Angular site is in the `angular-legacy` branch.
