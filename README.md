# Restoran Gigo

Multilingual static website for Restaurant Gigo, built with Astro. The site is
available in Serbian, English, and Russian.

## Development

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production site is generated in `dist/`. `npm run dev` and `npm run build`
run `scripts/sync-legacy.mjs` first to copy shared images and menu documents into
Astro's generated `public/` directory.

The SVGO dependency overrides address reported vulnerabilities in its selector
dependencies. Revisit them when SVGO supports the patched versions directly.

## Project structure

- `src/pages/` defines the localized site routes.
- `src/components/`, `src/layouts/`, and `src/styles/` contain the site UI.
- `src/data/` contains the localized copy, menu, wine, and gallery data.
- `images/` contains shared restaurant images.
- `public/images/gallery/` contains gallery photos and optimized previews.
- `public/` contains the site icons, gallery photos, hero video and `llms.txt`.
  Other shared images and menu documents are copied there from `images/` and
  `jelovnik/` by `scripts/sync-legacy.mjs`.

## Netlify

The root `netlify.toml` configures Netlify to run `npm run build` and publish
`dist/`. Connect this GitHub repository to Netlify to enable deploys on push.

## SEO

Localized page titles and descriptions are maintained in `src/data/page-meta.ts`.
The shared layout generates canonical URLs, language alternates, social metadata,
and Restaurant structured data. The share image is a JPEG for compatibility with
social platforms. The build also generates `/sitemap.xml` and `/robots.txt`.
Netlify builds use the site's primary URL; other builds use the fallback `site`
URL in `astro.config.mjs`. Update that fallback if the production domain changes.
