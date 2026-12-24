# juamber.com

Personal page of Juan Sáez García. A static [Astro](https://astro.build) site with no backend, in nine languages, published on GitHub Pages.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type check and build to dist/
npm run preview   # serve dist/
```

## Where to change things

| What | File |
| --- | --- |
| Texts | `src/i18n/<language>.ts` |
| Email, links and tech stack | `src/site.ts` |
| Page structure | `src/pages/[...lang].astro` |
| Colours and layout | `src/styles.css` |
| Portrait | `src/assets/juan.jpg`, and `public/og.jpg` for link previews (1200×630) |

To add a language, copy `src/i18n/en.ts`, register it in `src/i18n/index.ts` and add its code to `LANGS` in `astro.config.mjs`.

Spanish is at `/` and the others at `/<language>/`. A first visit to `/` goes to the browser's language; choosing one in the menu is remembered.

## Publishing

`.github/workflows/deploy.yml` builds and publishes on every push to `master` or `main`. The repository needs **Settings → Pages → Source: GitHub Actions**, with `juamber.com` as custom domain.
