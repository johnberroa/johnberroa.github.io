# Blog

The home page has a **Blog** section (post cards). The full archive is at [/posts/](posts/index.html). Each post is its own page under `/posts/<slug>.html`.

> **Note:** We use `/posts/` instead of `/blog/` because GitHub Pages had a stale legacy page at `/blog/` on this domain.

## Add a new post

1. **Add an entry** to `blog.items` in `config.js`:
   - `slug` — short URL name (e.g. `my-topic`)
   - `title`, `date` (YYYY-MM-DD), `blurb`, optional `tags`
   - `paragraphs` — array of strings (one per paragraph)
   - **Optional image** — add to `assets/img/blog/` (or anywhere under `assets/`):
     - `image`: `"assets/img/blog/my-photo.jpg"`
     - `imageAlt`: short description for accessibility
     - `imageCaption`: optional line under the image
     - `imageLayout`: `"aside"` (image to the right of the title; default) or `"banner"` (wide image under the title block)

2. **Create** `posts/<slug>.html` by copying an existing post file (e.g. `posts/crane-automation.html`) and change only:
   ```html
   <main id="content" data-blog-slug="my-topic"></main>
   ```

3. **Preview** with a local server from the repo root (`python3 -m http.server 8000`), then open:
   - `http://127.0.0.1:8000/posts/my-topic.html`

4. **Optional:** add the URL to `sitemap.xml` for search engines.

Post body text lives in `config.js` so you edit in one place; the HTML file only wires the slug to the template in `js/main.js`.