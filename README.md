# assets

Static asset hosting on GitHub Pages at [assets.camuflai.com](https://assets.camuflai.com).
General (`/`) shows icons on light and dark backgrounds. Mail (`/mail/`) lists
email illustrations. Each asset has a direct link and a Copy URL button.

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

To add a category, create its route in `src/pages/`, use the `AssetCatalog`
component and register the label and path in `src/components/AssetCatalog.astro`.

Icon sources: [Lucide](https://lucide.dev) (ISC),
[Simple Icons](https://simpleicons.org) (CC0).
