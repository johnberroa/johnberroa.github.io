# Deploying to GitHub Pages (`johnberroa.github.io`)

Static site (no Jekyll). `.nojekyll` at the root tells GitHub Pages to serve files as-is.

Live site: https://johnberroa.github.io/

## One-time setup

1. **Pages source:** Repo **Settings → Pages** (or [settings/pages](https://github.com/johnberroa/johnberroa.github.io/settings/pages)) → **Build and deployment → Source: GitHub Actions**.
2. **Formspree secret:** **Settings → Secrets and variables → Actions** → New repository secret  
   - Name: `CONTACT_FORM_ENDPOINT`  
   - Value: your Formspree URL (e.g. `https://formspree.io/f/…`). Your inbox stays in Formspree, not in the repo.

Each push to **`master`** runs [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml), which runs `node scripts/inject-contact-endpoint.mjs` (using that secret), then deploys the site **including** generated `js/contact-endpoint.js`.

That file is **gitignored** and must **not** be committed.

## Local preview

```bash
cp .env.example .env   # set CONTACT_FORM_ENDPOINT to the same URL as the secret
node scripts/inject-contact-endpoint.mjs
python3 -m http.server 8000
```

Open http://127.0.0.1:8000 (not `file://`).

## Day-to-day publish

1. Edit `config.js` (and assets as needed), commit on **`master`**, `git push`.
2. **Actions** tab → wait for **Deploy to GitHub Pages** to finish (green).
3. Hard-refresh the live site if needed (`Cmd+Shift+R`).

If the contact form says “not configured”, check: Actions run succeeded, secret name is exactly `CONTACT_FORM_ENDPOINT`, and Pages source is **GitHub Actions** (not “Deploy from a branch”).

## SEO URLs

Keep aligned with `site.url` in `config.js`:

- `robots.txt` → `Sitemap:` line
- `sitemap.xml` → `<loc>` URL
- `index.html` → canonical / Open Graph URLs in `<head>`