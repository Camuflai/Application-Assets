# assets

Static SVG asset hosting on GitLab Pages. The index page lists every file
from `public/icons/` with a light/dark preview and a copy-URL button.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Deployment

Pushes to the default branch run the `pages` job from `.gitlab-ci.yml` and
publish the site (see **Deploy → Pages** for the URL). The base path is
derived from `CI_PAGES_URL` automatically.

## Adding an asset

Drop a `.svg` into `public/icons/` (light variants into
`public/icons/light/`) and push — the index is generated from the directory
at build time.

Icon sources: [Lucide](https://lucide.dev) (ISC),
[Simple Icons](https://simpleicons.org) (CC0).
