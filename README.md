# Shelfie Club – shelfieclubs.store

Review site for skincare, makeup, fragrance, wax melts and candles. A static site generated with Node and hosted on GitHub Pages.

## Structure

- `src/data.js` – all content: site info, categories and every review (title, scores, pros/cons, photos, YouTube videos...).
- `src/build.js` – the script that generates HTML, CSS, JS and the sitemap into `dist/`.
- `assets/img/` – photos used in the articles (illustrative images from Unsplash, Unsplash License).
- `.github/workflows/deploy.yml` – every push to `main` builds the site and publishes it to GitHub Pages.

## Adding or editing a review

1. Open `src/data.js` on GitHub (pencil icon) or on your computer.
2. Add a new object to the `reviews` array, following the existing ones:
   - `slug`: the URL path, lowercase, words joined by hyphens.
   - `category`: `beauty`, `fragrance` or `home-scents`.
   - `rating`: 0–5, half points allowed (4.5).
   - `hero`, `gallery`: file names inside `assets/img/`.
   - `videos`: YouTube video IDs (the part after `v=` in the link).
3. Commit. The site updates itself within a minute or two.

## Adding your own photos or videos

- Photos: upload to `assets/img/` (keep each under 300 KB so pages load fast), then reference the file name in the review.
- Your own videos: upload to YouTube (unlisted is fine), copy the video ID and add it to the `videos` array.

## Running locally

```
node src/build.js
```

The output is in `dist/`. Serve it with any static server, for example `node src/serve.js dist` and open http://localhost:4173.

## Domain

The `CNAME` file is generated automatically with `shelfieclubs.store`. DNS points to GitHub Pages:

- A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME `www` → `letruonggiang221-debug.github.io`
