# Deploying to GitHub Pages (`johnberroa.github.io`)

This repo is a **static site** (no Jekyll build). `.nojekyll` at the root tells GitHub Pages to serve files as-is.

## Local preview

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000 (use a local server, not `file://`).

## Publish

1. Edit content in `config.js`, then commit on **`master`**.
2. `git push origin master`
3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **`master`**
   - Folder: **`/ (root)`**
4. Live site: https://johnberroa.github.io/
5. After deploy, hard-refresh if you still see the old Jekyll site (`Cmd+Shift+R`).

## SEO URLs

When the site is live, keep these aligned with `site.url` in `config.js`:

- `robots.txt` → `Sitemap:` line
- `sitemap.xml` → `<loc>` URL
- `index.html` → canonical / Open Graph URLs in `<head>`