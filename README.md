# assets

Static asset hosting on GitHub Pages at [assets.camuflai.com](https://assets.camuflai.com).
General (`/`) shows icons on light and dark backgrounds. Mail (`/mail/`) lists
email illustrations. Each asset has a direct link and a Copy URL button.
Application (`/application/`) lists the public icons and interface images used by
CamuflaiRailway, discovered recursively from `public/application/`.
`/assets.json` returns all asset URLs grouped by category slug, generated at
build time.

## Local development

```bash
npm ci
npm run dev -- --background
npm run build       # output in dist/
```

## Deployment

The GitHub Actions workflow `.github/workflows/deploy.yml` builds and deploys
GitHub Pages on pushes to `main` and supports manual runs.

## Adding an asset

- General reads `.svg` files from `public/icons/` and `public/icons/light/`.
- Mail discovers AVIF, GIF, JPEG, PNG, SVG and WebP files placed directly in
  `public/images/mail/` on the next build.

To add a category, register its slug, label, path and asset directories in
`src/categories.ts`, then create its route in `src/pages/` using the
`AssetCatalog` component. The new category appears in the navigation and in
`/assets.json` automatically.

Icon sources: [Lucide](https://lucide.dev) (ISC),
[Simple Icons](https://simpleicons.org) (CC0), and
[Heroicons](https://heroicons.com) (MIT). Application retains the existing
CamuflaiRailway artwork and third-party brand logos. Lucide and Heroicons license
notices are included in `public/application/`.
