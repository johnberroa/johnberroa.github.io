# Deploying to GitHub Pages (`johnberroa.github.io`)

This repo is a **static site** (no Jekyll build). `.nojekyll` at the root tells GitHub Pages to serve files as-is.

## Contact form (no email in the repo)

Your **inbox address** lives only in [Formspree](https://formspree.io/) (or whatever receives the POST). Do not put it in `config.js` or any committed file ([GROWING.md](GROWING.md)).

The form POST URL is injected at deploy time:

| Where | What to set |
| --- | --- |
| **Local** | Copy `.env.example` → `.env`, set `CONTACT_FORM_ENDPOINT`, then run `node scripts/inject-contact-endpoint.mjs` |
| **GitHub** | Repo **Settings → Secrets and variables → Actions** → secret `CONTACT_FORM_ENDPOINT` (same URL as Formspree gives you) |

That writes gitignored `js/contact-endpoint.js`, which the site loads before `main.js`.

## Local preview

```bash
cp .env.example .env   # then edit CONTACT_FORM_ENDPOINT
node scripts/inject-contact-endpoint.mjs
python3 -m http.server 8000
```

Open http://127.0.0.1:8000 (use a local server, not `file://`).

## Publish

### 1. One-time: GitHub Pages via Actions

1. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **GitHub Actions** (not “Deploy from a branch”).
2. Add the `CONTACT_FORM_ENDPOINT` secret (see above).
3. Push to **`master`**. The workflow [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) injects the endpoint and deploys.

Live site: https://johnberroa.github.io/

After deploy, hard-refresh if you still see an old version (`Cmd+Shift+R`).

### 2. Day-to-day

1. Edit content in `config.js`, commit on **`master`**, `git push`.
2. Wait for the **Deploy to GitHub Pages** workflow to finish (Actions tab).

> If Pages is still set to **Deploy from branch `master`**, either switch to **GitHub Actions** as above, or the contact form will not receive your injected endpoint on production.

## Email already in git history?

Removing your address from today’s files does **not** remove old commits. Anyone (or archive sites) may already have copied it from a past push.

To scrub history you must **rewrite history** (`git filter-repo` or BFG) and **force-push**. That does not “break” the live site, but it rewrites SHAs — anyone who cloned the repo must re-clone or reset. It also cannot fully undo leaks that already left GitHub.

Only do that if you care about history hygiene; it is optional and separate from the changes above.

## SEO URLs

When the site is live, keep these aligned with `site.url` in `config.js`:

- `robots.txt` → `Sitemap:` line
- `sitemap.xml` → `<loc>` URL
- `index.html` → canonical / Open Graph URLs in `<head>`