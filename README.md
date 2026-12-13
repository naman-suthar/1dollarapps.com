# 1dollarapps.com

The 1 Dollar Apps website: React + TypeScript + Tailwind (shadcn layout), built with Vite into static files.

- `npm run dev`: local preview at http://localhost:5173
- `npm run build`: static site in `dist/`
- App list: generated from AppManagerAgent's `registry.yaml` (every live app on Play, with its real Play title,
  short description and icon) plus real Pixelots sprites from Pupppy. Refresh after an app goes live:
  `"/Volumes/HP P900/AppManagerAgent/.venv/bin/python" scripts/sync_apps.py`
- `node scripts/shoot.mjs <dir> [w] [h]`: screenshots of every section (QA; needs the dev server on :5199)
- Deploy: push to `main` on GitHub; `.github/workflows/deploy.yml` publishes to GitHub Pages, and `public/CNAME`
  sets the custom domain.

Components: `src/components/ui/sticker-flood.tsx` (WebGL particle fluid, extended with an `images` prop so it pours
our app icons), `src/components/site/` (phone mockup with the hero apps' effects, sections, brand marks).
