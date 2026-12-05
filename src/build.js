// Generates the whole static site from src/data.js into dist/ (images are copied from assets/img).
// Run: node src/build.js
const fs = require("fs");
const path = require("path");
const { site, categories, reviews } = require("./data");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "dist");
const IMG = "/assets/img/";

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "assets", "img"), path.join(OUT, "assets", "img"), { recursive: true });

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const catOf = (slug) => categories.find((c) => c.slug === slug);
const reviewUrl = (r) => `/review/${r.slug}/`;
const catUrl = (c) => `/${c.slug}/`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}`;
};
const byDate = (a, b) => (a.date < b.date ? 1 : -1);

function stars(rating, size = "") {
  const pct = Math.round((rating / 5) * 100);
  return `<span class="stars ${size}" aria-label="${rating} out of 5 stars" title="${rating}/5"><span class="stars-bg">★★★★★</span><span class="stars-fg" style="width:${pct}%">★★★★★</span></span>`;
}

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const brandMark = `<span class="brand-mark"><svg viewBox="0 0 120 120" width="36" height="36" aria-hidden="true"><rect width="120" height="120" rx="28" fill="#7a2e4a"/><g fill="#faf6f1"><rect x="33" y="34" width="10" height="9" rx="2.5"/><rect x="35.5" y="42" width="5" height="6"/><rect x="26" y="47" width="24" height="37" rx="6"/><rect x="55" y="57" width="22" height="7" rx="2.5"/><rect x="56" y="65" width="20" height="19" rx="4"/><rect x="83" y="56" width="18" height="28" rx="4"/><rect x="91.25" y="48" width="1.5" height="8"/></g><path fill="#c8a24a" d="M92 33c4.2 5.3 6.4 8.9 6.4 12.2A6.4 6.4 0 0 1 92 51.6a6.4 6.4 0 0 1-6.4-6.4C85.6 41.9 87.8 38.3 92 33z"/><rect x="18" y="84" width="90" height="5" rx="2.5" fill="#c8a24a"/></svg></span>`;

function layout({ title, description, canonical, body, image, jsonld, bodyClass = "" }) {
  const fullTitle = title === site.name ? `${site.name} – ${site.tagline}` : `${title} | ${site.name}`;
  const ogImage = site.url + (image ? IMG + image : IMG + "og-cover.png");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${canonical}">
<meta property="og:type" content="${canonical.startsWith("/review/") ? "article" : "website"}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${canonical}">
<meta property="og:image" content="${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7a2e4a">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${site.name} – home">
      ${brandMark}<span class="brand-name">Shelfie<em>Club</em></span>
    </a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle" aria-hidden="true">
    <label for="nav-toggle" class="nav-burger" aria-label="Open menu"><span></span><span></span><span></span></label>
    <nav class="nav" aria-label="Main">
      ${categories.map((c) => `<a href="${catUrl(c)}">${c.name}</a>`).join("")}
      <a href="/about/">About</a>
      <a href="/contact/">Contact</a>
    </nav>
    <button class="search-btn" type="button" data-search-open aria-label="Search">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <span>Search</span>
    </button>
  </div>
</header>
<div class="search-overlay" data-search hidden>
  <div class="search-box">
    <div class="search-row">
      <input type="search" data-search-input placeholder="Search products, brands, scents..." autocomplete="off" aria-label="Search">
      <button type="button" data-search-close aria-label="Close">✕</button>
    </div>
    <div class="search-results" data-search-results></div>
  </div>
</div>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/">${brandMark}<span class="brand-name">Shelfie<em>Club</em></span></a>
      <p class="muted">${esc(site.tagline)}. Every product is used for real before we write about it; scores are the personal opinion of the Shelfie Club team.</p>
    </div>
    <div>
      <h4>Categories</h4>
      ${categories.map((c) => `<a href="${catUrl(c)}">${c.name}</a>`).join("")}
    </div>
    <div>
      <h4>Shelfie Club</h4>
      <a href="/about/">About</a>
      <a href="/how-we-review/">How we review &amp; disclosures</a>
      <a href="/contact/">Contact &amp; product submissions</a>
      <a href="/sitemap/">Sitemap</a>
    </div>
    <div>
      <h4>Get in touch</h4>
      <a href="mailto:${site.email}">${site.email}</a>
      <p class="muted small">Illustrative photos from Unsplash (Unsplash License). Embedded review videos are from YouTube and belong to their creators.</p>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <span>© ${new Date().getFullYear()} ${site.name} · ${site.domain}</span>
    <a href="/how-we-review/">Affiliate disclosure</a>
  </div>
</footer>
<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}

function card(r, { big = false } = {}) {
  const c = catOf(r.category);
  return `<article class="card${big ? " card-big" : ""}">
  <a class="card-media" href="${reviewUrl(r)}">
    <img src="${IMG}${r.hero}" alt="${esc(r.name)}" loading="lazy" width="800" height="600">
    <span class="chip chip-cat">${c.icon} ${c.name}</span>
  </a>
  <div class="card-body">
    <div class="card-meta"><span class="brand-tag">${esc(r.brand)}</span><time datetime="${r.date}">${fmtDate(r.date)}</time></div>
    <h3 class="card-title"><a href="${reviewUrl(r)}">${esc(r.title)}</a></h3>
    <p class="card-excerpt">${esc(r.excerpt)}</p>
    <div class="card-foot">${stars(r.rating)}<strong>${r.rating.toFixed(1)}</strong><span class="muted">/ 5</span></div>
  </div>
</article>`;
}

function videoEmbed(id, title) {
  return `<div class="video" data-video="${id}">
  <button type="button" class="video-poster" aria-label="Play video: ${esc(title)}">
    <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
    <span class="play"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.5C4 2.3 2.3 4.8 1.5 7.7.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.5c2.9-.8 4.6-3.3 5.4-6.2C67.9 35 68 24 68 24s-.1-11-1.5-16.3z" fill="#f00"/><path d="M45 24 27 14v20" fill="#fff"/></svg></span>
  </button>
</div>`;
}

// ---------- Home ----------
function homePage() {
  const sorted = [...reviews].sort(byDate);
  const featured = sorted[0];
  const latest = sorted.slice(1, 7);
  const top = [...reviews].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow">Real reviews · Real use · Clear scores</p>
      <h1>Beauty, fragrance &amp; home scents:<br><em>worth buying or not?</em></h1>
      <p class="lead">Shelfie Club uses every product for at least two weeks, takes real photos, records video and scores it on five criteria before telling you whether to buy it.</p>
      <div class="hero-cta">
        ${categories.map((c) => `<a class="btn btn-ghost" href="${catUrl(c)}">${c.icon} ${c.name}</a>`).join("")}
      </div>
      <div class="hero-stats">
        <div><strong>${reviews.length}</strong><span>in-depth reviews</span></div>
        <div><strong>${reviews.reduce((n, r) => n + r.videos.length, 0)}</strong><span>video reviews</span></div>
        <div><strong>5</strong><span>scoring criteria</span></div>
      </div>
    </div>
    <div class="hero-art">
      <img class="art a1" src="${IMG}perfume-spray.jpg" alt="Fragrance" width="600" height="800">
      <img class="art a2" src="${IMG}the-ordinary.jpg" alt="Skincare" width="600" height="600" loading="lazy">
      <img class="art a3" src="${IMG}candle-jar-match.jpg" alt="Scented candle" width="600" height="600" loading="lazy">
    </div>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>Latest reviews</h2><p class="muted">Recent posts, each with real photos and video.</p></div>
  <div class="feature-grid">
    ${card(featured, { big: true })}
    <div class="cards cards-2">${latest.slice(0, 4).map((r) => card(r)).join("")}</div>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>Categories</h2></div>
  <div class="cat-grid">
    ${categories
      .map(
        (c) => `<a class="cat-tile" href="${catUrl(c)}" style="--bg:url(${IMG}${c.cover})">
      <span class="cat-icon">${c.icon}</span>
      <span class="cat-name">${c.name}</span>
      <span class="cat-short">${esc(c.short)} · ${reviews.filter((r) => r.category === c.slug).length} reviews</span>
    </a>`
      )
      .join("")}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="section-head"><h2>Top rated this month</h2><p class="muted">The products we would happily buy again with our own money.</p></div>
    <div class="cards cards-3">${top.map((r) => card(r)).join("")}</div>
  </div>
</section>

<section class="wrap section how">
  <div class="how-grid">
    <div>
      <h2>How we review</h2>
      <p>No review is written after a single day of use. Every product gets at least two weeks (fragrance: at least ten wears in different conditions; candles and melts: burned through, or at least twenty hours).</p>
      <a class="btn" href="/how-we-review/">Read our scoring criteria</a>
    </div>
    <ol class="steps">
      <li><strong>Buy or receive the product</strong><span>Gifted products are clearly labelled in the review.</span></li>
      <li><strong>Use it for real, take notes daily</strong><span>Photos are shot in the same light so they can be compared.</span></li>
      <li><strong>Score five criteria</strong><span>Each criterion is scored 0–5; the overall score is our final opinion.</span></li>
      <li><strong>Answer: should you buy it?</strong><span>And suggest an alternative if the answer is no.</span></li>
    </ol>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>All reviews</h2></div>
  <div class="cards cards-3">${sorted.slice(7).map((r) => card(r)).join("")}${latest.slice(4).map((r) => card(r)).join("")}</div>
</section>

<section class="newsletter">
  <div class="wrap newsletter-inner">
    <div>
      <h2>Is there a product you want us to review?</h2>
      <p class="muted">Send us the name. The most requested products get reviewed first.</p>
    </div>
    <a class="btn btn-light" href="/contact/">Send a suggestion</a>
  </div>
</section>`;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
  };
  return layout({ title: site.name, description: site.description, canonical: "/", body, jsonld, bodyClass: "home" });
}

// ---------- Category ----------
function categoryPage(c) {
  const list = reviews.filter((r) => r.category === c.slug).sort(byDate);
  const brands = [...new Set(list.map((r) => r.brand))];
  const body = `
<section class="cat-hero" style="--bg:url(${IMG}${c.cover})">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span>${c.name}</span></nav>
    <h1>${c.icon} ${c.name}</h1>
    <p class="lead">${esc(c.description)}</p>
  </div>
</section>
<section class="wrap section">
  <div class="filter-row" data-filter>
    <button class="chip is-active" type="button" data-brand="">All (${list.length})</button>
    ${brands.map((b) => `<button class="chip" type="button" data-brand="${esc(b)}">${esc(b)}</button>`).join("")}
  </div>
  <div class="cards cards-3" data-filter-list>
    ${list.map((r) => `<div data-brand="${esc(r.brand)}">${card(r)}</div>`).join("")}
  </div>
</section>`;
  return layout({
    title: `${c.name} reviews`,
    description: `${c.description} All ${c.name.toLowerCase()} reviews on Shelfie Club.`,
    canonical: catUrl(c),
    body,
    image: c.cover,
  });
}

// ---------- Review ----------
function reviewPage(r) {
  const c = catOf(r.category);
  const related = reviews.filter((x) => x.category === r.category && x.slug !== r.slug).slice(0, 3);
  const scoreRows = Object.entries(r.scores)
    .map(
      ([k, v]) => `<div class="score-row"><span>${esc(k)}</span><span class="bar"><span style="width:${(v / 5) * 100}%"></span></span><strong>${v.toFixed(1)}</strong></div>`
    )
    .join("");
  const body = `
<article class="review">
  <header class="review-head wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="${catUrl(c)}">${c.name}</a> › <span>${esc(r.brand)}</span></nav>
    <h1>${esc(r.title)}</h1>
    <p class="lead">${esc(r.excerpt)}</p>
    <div class="review-meta">
      <span class="rating-big">${stars(r.rating, "lg")}<strong>${r.rating.toFixed(1)}</strong>/5</span>
      <span>By <strong>${site.author}</strong></span>
      <time datetime="${r.date}">Updated ${fmtDate(r.date)}</time>
      <a class="chip chip-cat" href="${catUrl(c)}">${c.icon} ${c.name}</a>
    </div>
  </header>

  <figure class="review-hero wrap">
    <img src="${IMG}${r.hero}" alt="${esc(r.name)}" width="1200" height="800">
    <figcaption>${esc(r.name)} · illustrative photo</figcaption>
  </figure>

  <div class="wrap review-grid">
    <div class="review-main">
      <aside class="summary">
        <h2>Quick summary</h2>
        <div class="summary-grid">
          <div><span class="label">Overall score</span><span class="value">${r.rating.toFixed(1)}/5</span></div>
          <div><span class="label">Typical price</span><span class="value">${esc(r.price)}</span></div>
          <div><span class="label">Best for</span><span class="value">${esc(r.bestFor)}</span></div>
        </div>
        <p class="verdict-short">${esc(r.verdict)}</p>
      </aside>

      <section class="scores">
        <h2>Score breakdown</h2>
        ${scoreRows}
      </section>

      <section class="proscons">
        <div class="pros"><h3>Pros</h3><ul>${r.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        <div class="cons"><h3>Cons</h3><ul>${r.cons.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
      </section>

      ${r.sections
        .map((s) => `<section class="prose"><h2>${esc(s.h)}</h2>${s.p.map((p) => `<p>${esc(p)}</p>`).join("")}</section>`)
        .join("")}

      <section class="gallery">
        <h2>Photos</h2>
        <div class="gallery-grid">
          ${r.gallery.map((g, i) => `<a href="${IMG}${g}" target="_blank" rel="noopener"><img src="${IMG}${g}" alt="${esc(r.name)} – photo ${i + 1}" loading="lazy" width="600" height="450"></a>`).join("")}
        </div>
        <p class="muted small">Illustrative product photos; actual packaging may differ between batches.</p>
      </section>

      <section class="videos">
        <h2>Video reviews</h2>
        <div class="video-grid">
          ${r.videos.map((v, i) => videoEmbed(v, `${r.name} – video ${i + 1}`)).join("")}
        </div>
        <p class="muted small">Videos are embedded from YouTube for an extra perspective; the content belongs to their creators.</p>
      </section>

      <section class="specs">
        <h2>Details</h2>
        <table>${Object.entries(r.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
      </section>

      <section class="verdict">
        <h2>Verdict: should you buy it?</h2>
        <div class="verdict-box">
          <div class="verdict-score">${r.rating.toFixed(1)}<small>/5</small>${stars(r.rating)}</div>
          <p>${esc(r.verdict)}</p>
        </div>
      </section>

      <div class="share">
        <span>Share:</span>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(site.url + reviewUrl(r))}" target="_blank" rel="noopener">Facebook</a>
        <a href="https://twitter.com/intent/tweet?url=${encodeURIComponent(site.url + reviewUrl(r))}&text=${encodeURIComponent(r.title)}" target="_blank" rel="noopener">X</a>
        <button type="button" data-copy="${site.url}${reviewUrl(r)}">Copy link</button>
      </div>
    </div>

    <aside class="review-side">
      <div class="side-box">
        <h3>More in ${c.name}</h3>
        ${related.map((x) => `<a class="side-item" href="${reviewUrl(x)}"><img src="${IMG}${x.hero}" alt="" loading="lazy" width="120" height="90"><span><strong>${esc(x.name)}</strong><em>${x.rating.toFixed(1)}/5</em></span></a>`).join("")}
        <a class="btn btn-ghost btn-block" href="${catUrl(c)}">All ${c.name.toLowerCase()} reviews</a>
      </div>
      <div class="side-box side-note">
        <h3>Transparency</h3>
        <p class="small">Shelfie Club buys its own products unless a review says otherwise. Some links may be affiliate links; they never affect the score. <a href="/how-we-review/">Read more</a>.</p>
      </div>
    </aside>
  </div>
</article>

<section class="wrap section">
  <div class="section-head"><h2>Keep reading</h2></div>
  <div class="cards cards-3">${[...reviews].filter((x) => x.slug !== r.slug).sort(byDate).slice(0, 3).map((x) => card(x)).join("")}</div>
</section>`;

  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Review",
    name: r.title,
    datePublished: r.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 0 },
    itemReviewed: { "@type": "Product", name: r.name, brand: { "@type": "Brand", name: r.brand }, image: site.url + IMG + r.hero },
    reviewBody: r.excerpt + " " + r.verdict,
  };
  return layout({ title: r.title, description: r.excerpt, canonical: reviewUrl(r), body, image: r.hero, jsonld });
}

// ---------- Static pages ----------
function simplePage({ slug, title, description, html, image }) {
  const body = `<section class="wrap section page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span>${esc(title)}</span></nav>
  <h1>${esc(title)}</h1>
  <div class="prose page-prose">${html}</div>
</section>`;
  return layout({ title, description, canonical: `/${slug}/`, body, image });
}

const aboutHtml = `
<p class="lead">Shelfie Club is an independent review site for skincare, makeup, fragrance, wax melts and candles. We write for shoppers: short in the verdict, detailed in the experience, and always answering the question “should I buy this?”</p>
<h2>Why Shelfie Club exists</h2>
<p>Most reviews online are either advertising or impressions after a single day. We wanted to do it differently: use products long enough, shoot photos under the same conditions, record video, compare against alternatives at the same price, and say plainly who should buy and who should skip.</p>
<h2>What we review</h2>
<ul>
<li><strong>Skincare &amp; makeup:</strong> serums, moisturizers, sunscreens and color cosmetics, with a focus on products that are easy to buy.</li>
<li><strong>Fragrance:</strong> men’s, women’s and unisex, judged on notes, longevity, projection and the right occasions.</li>
<li><strong>Wax melts &amp; candles:</strong> wax melts, scented candles and handmade wax, judged on throw, hours of fragrance and cost per hour.</li>
</ul>
<h2>The team</h2>
<p>Shelfie Club is run by a small group of people who love beauty products and scents. Every article is written by a real person who used the product; nothing is auto-generated.</p>
<p>Partnerships, product submissions or corrections: <a href="mailto:${site.email}">${site.email}</a>.</p>`;

const policyHtml = `
<p class="lead">This page explains how Shelfie Club scores products, how we make money and what we promise our readers.</p>
<h2>The scoring scale</h2>
<p>Each product is scored on five criteria from 0 to 5 (half points allowed). The overall score is the reviewer’s judgement, not a mechanical average, because some criteria matter more than others depending on the product type.</p>
<table>
<tr><th>Skincare &amp; makeup</th><td>Results · Texture · Ingredients · Value · Packaging</td></tr>
<tr><th>Fragrance</th><td>Scent · Longevity · Projection · Value · Bottle</td></tr>
<tr><th>Wax melts &amp; candles</th><td>Scent · Scent throw · Burn time · Value · Packaging</td></tr>
</table>
<p><strong>5.0</strong> outstanding, we would buy it again · <strong>4.0–4.5</strong> very good with minor flaws · <strong>3.0–3.5</strong> fine, but only for a specific type of user · <strong>below 3.0</strong> not recommended.</p>
<h2>Minimum testing time</h2>
<ul>
<li>Skincare: 4 weeks; sunscreen and makeup: 2 weeks.</li>
<li>Fragrance: at least 10 wears in different conditions (hot days, air conditioning, evenings).</li>
<li>Candles and wax melts: burned through, or at least 20 hours, in at least two room sizes.</li>
</ul>
<h2>Affiliate links</h2>
<p>Some links in our articles may be affiliate links. If you buy through them, Shelfie Club earns a small commission at no extra cost to you. Commissions never influence scores or verdicts; we still give low scores and say “do not buy” when a product does not deserve your money.</p>
<h2>Gifted products</h2>
<p>When a brand sends us a product, the review states “product provided by the brand”. We do not accept payment for positive reviews and brands never approve articles before publication.</p>
<h2>Photos and videos</h2>
<p>Photos include our own shots and illustrative images from Unsplash under the Unsplash License. Review videos are embedded from YouTube to offer additional perspectives; copyright belongs to their creators. If you are a creator and do not want your video featured on Shelfie Club, email us.</p>
<h2>Disclaimer</h2>
<p>Reviews reflect personal experience on one skin type and one set of scent preferences. Cosmetics can irritate other people; patch test before use. Prices are correct at the time of writing and may change.</p>`;

const contactHtml = `
<p class="lead">Want us to review a product, interested in working together, or spotted a mistake in an article? Write to us.</p>
<div class="contact-grid">
  <div class="side-box">
    <h3>Email</h3>
    <p><a href="mailto:${site.email}">${site.email}</a></p>
    <p class="small muted">We reply within 2–3 business days.</p>
  </div>
  <div class="side-box">
    <h3>Send a product for review</h3>
    <p class="small">We accept products from brands on these terms: the review states the source, the brand does not approve the article in advance, and the score is ours alone. Please email before shipping.</p>
  </div>
  <div class="side-box">
    <h3>Suggest a product</h3>
    <p class="small">Tell us what you are unsure about. The most requested products get reviewed first.</p>
  </div>
</div>
<form class="contact-form" action="mailto:${site.email}" method="post" enctype="text/plain">
  <label>Your name<input type="text" name="name" required></label>
  <label>Email<input type="email" name="email" required></label>
  <label>Message<textarea name="message" rows="5" required placeholder="For example: please review the Skin1004 Centella sunscreen..."></textarea></label>
  <button class="btn" type="submit">Send email</button>
</form>`;

// ---------- CSS ----------
const css = `
:root{--bg:#faf6f1;--bg2:#f1e9df;--card:#fff;--ink:#241d1a;--ink2:#5c524c;--muted:#8a7f78;--line:#e8dfd4;--accent:#7a2e4a;--accent2:#9c3f63;--gold:#c8a24a;--ok:#2f7d5a;--bad:#b03a3a;--radius:18px;--shadow:0 10px 30px rgba(60,40,30,.08);--font:"Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif;--serif:"Playfair Display",Georgia,serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font);line-height:1.65;font-size:16px;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto;display:block}
a{color:var(--accent);text-decoration:none}a:hover{color:var(--accent2)}
h1,h2,h3,h4{font-family:var(--serif);line-height:1.2;margin:0 0 .5em;font-weight:600;letter-spacing:-.01em}
h1{font-size:clamp(1.9rem,4vw,3rem)}h2{font-size:clamp(1.4rem,2.6vw,2rem)}h3{font-size:1.15rem}
p{margin:0 0 1em}.muted{color:var(--muted)}.small{font-size:.9rem}.lead{font-size:1.12rem;color:var(--ink2)}
.wrap{width:min(1180px,100% - 32px);margin-inline:auto}
.section{padding:48px 0}.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px}.section-head p{margin:0}
.skip{position:absolute;left:-999px;top:0;background:var(--accent);color:#fff;padding:8px 12px}.skip:focus{left:8px;z-index:100}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--accent);color:#fff;padding:12px 20px;border-radius:999px;font-weight:600;border:2px solid var(--accent);cursor:pointer;font-family:inherit;font-size:1rem;transition:.2s}
.btn:hover{background:var(--accent2);border-color:var(--accent2);color:#fff}
.btn-ghost{background:transparent;color:var(--accent)}.btn-ghost:hover{background:var(--accent);color:#fff}
.btn-light{background:#fff;color:var(--accent);border-color:#fff}.btn-light:hover{background:var(--bg2);border-color:var(--bg2);color:var(--accent)}
.btn-block{display:flex;justify-content:center;width:100%;margin-top:12px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:var(--bg2);color:var(--ink2);font-size:.85rem;font-weight:600;border:1px solid transparent;cursor:pointer;font-family:inherit}
.chip.is-active,.chip:hover{background:var(--accent);color:#fff}
.chip-cat{background:rgba(255,255,255,.92);color:var(--accent)}
/* header */
.site-header{position:sticky;top:0;z-index:50;background:rgba(250,246,241,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.header-inner{display:flex;align-items:center;gap:20px;height:68px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink)}
.brand-mark{width:36px;height:36px;display:grid;place-items:center;flex:none}.brand-mark svg{display:block;width:36px;height:36px}
.brand-name{font-family:var(--serif);font-size:1.35rem;font-weight:700;letter-spacing:-.02em}.brand-name em{color:var(--accent);font-style:normal}
.nav{display:flex;gap:4px;margin-left:auto}.nav a{padding:8px 14px;border-radius:999px;color:var(--ink2);font-weight:500}.nav a:hover{background:var(--bg2);color:var(--ink)}
.search-btn{display:inline-flex;align-items:center;gap:8px;background:var(--bg2);border:0;border-radius:999px;padding:9px 14px;font-family:inherit;font-weight:600;color:var(--ink2);cursor:pointer}.search-btn:hover{background:var(--line)}
.nav-toggle{display:none}.nav-burger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:8px;margin-left:auto}.nav-burger span{width:24px;height:2px;background:var(--ink);display:block;border-radius:2px}
@media(max-width:860px){
 .nav-burger{display:flex}.search-btn span{display:none}
 .nav{display:none;position:absolute;left:0;right:0;top:68px;background:var(--bg);border-bottom:1px solid var(--line);flex-direction:column;padding:12px 16px 16px}
 .nav-toggle:checked ~ .nav{display:flex}.nav a{padding:12px 14px}
}
/* search */
.search-overlay{position:fixed;inset:0;background:rgba(36,29,26,.55);z-index:90;display:flex;align-items:flex-start;justify-content:center;padding:80px 16px}
.search-overlay[hidden]{display:none}
.search-box{background:#fff;width:min(680px,100%);border-radius:var(--radius);box-shadow:var(--shadow);overflow:hidden}
.search-row{display:flex;gap:8px;padding:12px;border-bottom:1px solid var(--line)}
.search-row input{flex:1;border:0;font:inherit;font-size:1.1rem;padding:10px 12px;outline:none}
.search-row button{border:0;background:var(--bg2);border-radius:10px;width:42px;cursor:pointer;font-size:1rem}
.search-results{max-height:60vh;overflow:auto}
.search-results a{display:flex;gap:12px;padding:12px;border-bottom:1px solid var(--line);color:var(--ink);align-items:center}
.search-results a:hover{background:var(--bg)}
.search-results img{width:64px;height:48px;object-fit:cover;border-radius:8px}
.search-results strong{display:block;font-size:.95rem}.search-results em{font-style:normal;color:var(--muted);font-size:.85rem}
.search-empty{padding:20px;color:var(--muted);text-align:center}
/* hero */
.hero{padding:56px 0 24px;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;font-weight:700;color:var(--accent);margin-bottom:14px}
.hero h1{font-size:clamp(2.2rem,5vw,3.8rem);margin-bottom:18px}.hero h1 em{font-style:italic;color:var(--accent)}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0}
.hero-stats{display:flex;gap:28px;margin-top:28px;flex-wrap:wrap}.hero-stats div{display:flex;flex-direction:column}.hero-stats strong{font-family:var(--serif);font-size:1.9rem;line-height:1}.hero-stats span{color:var(--muted);font-size:.85rem}
.hero-art{position:relative;height:520px}
.art{position:absolute;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)}
.a1{width:58%;height:78%;left:0;top:6%;z-index:2}
.a2{width:46%;height:46%;right:0;top:0;z-index:1}
.a3{width:48%;height:44%;right:4%;bottom:0;z-index:3}
@media(max-width:860px){.hero-grid{grid-template-columns:1fr}.hero-art{height:360px}.hero{padding-top:32px}}
/* cards */
.cards{display:grid;gap:22px}.cards-3{grid-template-columns:repeat(3,1fr)}.cards-2{grid-template-columns:repeat(2,1fr)}
.feature-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:22px}
@media(max-width:960px){.cards-3{grid-template-columns:repeat(2,1fr)}.feature-grid{grid-template-columns:1fr}}
@media(max-width:600px){.cards-3,.cards-2{grid-template-columns:1fr}}
.card{background:var(--card);border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);display:flex;flex-direction:column;transition:transform .2s}
.card:hover{transform:translateY(-3px)}
.card-media{position:relative;display:block;aspect-ratio:4/3;overflow:hidden}.card-media img{width:100%;height:100%;object-fit:cover;transition:transform .4s}.card:hover .card-media img{transform:scale(1.04)}
.card-media .chip{position:absolute;left:12px;top:12px}
.card-body{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.card-meta{display:flex;justify-content:space-between;font-size:.8rem;color:var(--muted)}.brand-tag{color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.card-title{font-size:1.1rem;margin:0}.card-title a{color:var(--ink)}.card-title a:hover{color:var(--accent)}
.card-excerpt{color:var(--ink2);font-size:.93rem;margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card-foot{margin-top:auto;display:flex;align-items:center;gap:8px;padding-top:6px}
.card-big .card-media{aspect-ratio:4/3}.card-big .card-title{font-size:1.5rem}.card-big .card-excerpt{-webkit-line-clamp:4;font-size:1rem}
/* stars */
.stars{position:relative;display:inline-block;font-size:1rem;line-height:1;letter-spacing:2px;color:var(--line)}
.stars-fg{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:var(--gold)}
.stars.lg{font-size:1.4rem}
/* categories */
.cat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
@media(max-width:760px){.cat-grid{grid-template-columns:1fr}}
.cat-tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:230px;border-radius:var(--radius);padding:22px;color:#fff;background:linear-gradient(to top,rgba(30,15,20,.85),rgba(30,15,20,.1)),var(--bg) center/cover;box-shadow:var(--shadow);overflow:hidden;transition:transform .2s}
.cat-tile:hover{transform:translateY(-3px);color:#fff}
.cat-icon{font-size:1.6rem}.cat-name{font-family:var(--serif);font-size:1.6rem;font-weight:600}.cat-short{opacity:.85;font-size:.9rem}
.band{background:var(--bg2);padding:48px 0}
/* how */
.how-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:40px;align-items:center}
@media(max-width:860px){.how-grid{grid-template-columns:1fr}}
.steps{list-style:none;counter-reset:s;padding:0;margin:0;display:grid;gap:14px}
.steps li{counter-increment:s;display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:start;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:var(--shadow)}
.steps li::before{content:counter(s);width:44px;height:44px;border-radius:12px;background:var(--accent);color:#fff;display:grid;place-items:center;font-family:var(--serif);font-size:1.2rem;font-weight:700;grid-row:span 2}
.steps strong{display:block}.steps span{color:var(--muted);font-size:.9rem}
.newsletter{background:var(--accent);color:#fff;padding:44px 0;margin-top:20px}
.newsletter-inner{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}.newsletter h2{color:#fff;margin-bottom:4px}.newsletter .muted{color:rgba(255,255,255,.8)}
/* category page */
.cat-hero{padding:60px 0;background:linear-gradient(to right,rgba(250,246,241,.97) 35%,rgba(250,246,241,.55)),var(--bg) center/cover}
.crumbs{font-size:.85rem;color:var(--muted);margin-bottom:12px}.crumbs a{color:var(--muted)}.crumbs a:hover{color:var(--accent)}
.filter-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
/* review */
.review-head{padding-top:36px;max-width:860px}
.review-meta{display:flex;align-items:center;gap:18px;flex-wrap:wrap;color:var(--muted);font-size:.92rem;margin:14px 0 24px}
.rating-big{display:inline-flex;align-items:center;gap:8px;color:var(--ink)}.rating-big strong{font-family:var(--serif);font-size:1.5rem}
.review-hero{margin:0 auto 32px}.review-hero img{width:100%;max-height:560px;object-fit:cover;border-radius:var(--radius);box-shadow:var(--shadow)}
.review-hero figcaption{font-size:.85rem;color:var(--muted);margin-top:8px}
.review-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:40px;align-items:start}
@media(max-width:960px){.review-grid{grid-template-columns:1fr}}
.review-main>section,.summary{margin-bottom:36px}
.summary{background:#fff;border-radius:var(--radius);padding:22px 24px;box-shadow:var(--shadow);border-left:5px solid var(--accent)}
.summary-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:14px}
@media(max-width:600px){.summary-grid{grid-template-columns:1fr}}
.summary .label{display:block;font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.summary .value{font-weight:600}
.verdict-short{margin:0;color:var(--ink2)}
.score-row{display:grid;grid-template-columns:150px 1fr 44px;align-items:center;gap:12px;margin-bottom:10px;font-size:.95rem}
.bar{height:10px;background:var(--bg2);border-radius:999px;overflow:hidden}.bar span{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--gold));border-radius:999px}
.score-row strong{text-align:right}
@media(max-width:600px){.score-row{grid-template-columns:110px 1fr 40px}}
.proscons{display:grid;grid-template-columns:1fr 1fr;gap:18px}
@media(max-width:700px){.proscons{grid-template-columns:1fr}}
.pros,.cons{background:#fff;border-radius:var(--radius);padding:18px 20px;box-shadow:var(--shadow)}
.pros h3{color:var(--ok)}.cons h3{color:var(--bad)}
.pros ul,.cons ul{margin:0;padding-left:0;list-style:none}.pros li,.cons li{padding-left:26px;position:relative;margin-bottom:8px}
.pros li::before{content:"✓";position:absolute;left:0;color:var(--ok);font-weight:700}.cons li::before{content:"✕";position:absolute;left:0;color:var(--bad);font-weight:700}
.prose p{font-size:1.04rem;color:var(--ink2)}.prose h2{margin-top:.4em}
.gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.gallery-grid img{aspect-ratio:4/3;object-fit:cover;border-radius:14px;width:100%}
@media(max-width:600px){.gallery-grid{grid-template-columns:1fr 1fr}}
.video-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:700px){.video-grid{grid-template-columns:1fr}}
.video{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;box-shadow:var(--shadow)}
.video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.video-poster{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:#000;cursor:pointer}
.video-poster img{width:100%;height:100%;object-fit:cover;opacity:.9;transition:.2s}.video-poster:hover img{opacity:1;transform:scale(1.02)}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))}
.specs table,.page-prose table{width:100%;border-collapse:collapse;background:#fff;border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow)}
.specs th,.specs td,.page-prose th,.page-prose td{text-align:left;padding:12px 16px;border-bottom:1px solid var(--line);vertical-align:top}
.specs th,.page-prose th{width:34%;color:var(--muted);font-weight:600;background:var(--bg)}
.verdict-box{display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center;background:var(--ink);color:#fff;border-radius:var(--radius);padding:26px}
.verdict-box p{margin:0;font-size:1.05rem}
.verdict-score{font-family:var(--serif);font-size:3.2rem;line-height:1;display:flex;flex-direction:column;gap:8px}.verdict-score small{font-size:1rem;color:rgba(255,255,255,.6)}
.verdict-box .stars{color:rgba(255,255,255,.25)}
@media(max-width:600px){.verdict-box{grid-template-columns:1fr}}
.share{display:flex;gap:12px;align-items:center;flex-wrap:wrap;font-size:.9rem;color:var(--muted)}
.share a,.share button{background:var(--bg2);border:0;border-radius:999px;padding:6px 14px;font:inherit;font-weight:600;color:var(--ink2);cursor:pointer}.share a:hover,.share button:hover{background:var(--accent);color:#fff}
.review-side{position:sticky;top:84px;display:grid;gap:18px}
.side-box{background:#fff;border-radius:var(--radius);padding:18px 20px;box-shadow:var(--shadow)}
.side-item{display:flex;gap:12px;align-items:center;color:var(--ink);padding:8px 0;border-bottom:1px solid var(--line)}.side-item:last-of-type{border:0}
.side-item img{width:72px;height:54px;object-fit:cover;border-radius:8px;flex:none}.side-item strong{display:block;font-size:.92rem;line-height:1.3}.side-item em{font-style:normal;color:var(--gold);font-weight:700;font-size:.85rem}
.side-note{background:var(--bg2);box-shadow:none}
/* static pages */
.page{max-width:820px}.page-prose h2{margin-top:1.4em}.page-prose ul{padding-left:20px;color:var(--ink2)}.page-prose p{color:var(--ink2)}
.contact-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:20px 0 30px}@media(max-width:700px){.contact-grid{grid-template-columns:1fr}}
.contact-form{display:grid;gap:14px;background:#fff;padding:24px;border-radius:var(--radius);box-shadow:var(--shadow)}
.contact-form label{display:grid;gap:6px;font-weight:600;font-size:.92rem}.contact-form input,.contact-form textarea{font:inherit;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.contact-form .btn{justify-self:start}
/* footer */
.site-footer{background:#1f1815;color:#d8cfc8;margin-top:40px;padding:48px 0 0}
.footer-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.2fr;gap:28px}
@media(max-width:860px){.footer-grid{grid-template-columns:1fr 1fr}}@media(max-width:520px){.footer-grid{grid-template-columns:1fr}}
.site-footer .brand{color:#fff}.site-footer .brand-name em{color:var(--gold)}.site-footer h4{color:#fff;font-family:var(--font);font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:12px}
.site-footer a{color:#d8cfc8;display:block;margin-bottom:8px}.site-footer a:hover{color:#fff}.site-footer .brand{display:inline-flex;margin-bottom:12px}
.site-footer .muted{color:#9f948c}
.footer-bottom{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid #352c27;margin-top:36px;padding:18px 0;font-size:.85rem;color:#9f948c}.footer-bottom a{display:inline;margin:0}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 18px;border-radius:999px;font-size:.9rem;z-index:100;opacity:0;transition:.2s;pointer-events:none}.toast.show{opacity:1}
.nf{text-align:center;padding:80px 0}.nf h1{font-size:5rem}
`;

// ---------- JS ----------
const js = `
(function(){
  // Video: the YouTube iframe is only loaded when the poster is clicked
  document.querySelectorAll('[data-video]').forEach(function(box){
    box.querySelector('.video-poster').addEventListener('click', function(){
      var id = box.getAttribute('data-video');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.title = 'YouTube review video';
      box.innerHTML = '';
      box.appendChild(f);
    });
  });

  // Brand filter on category pages
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    var items = document.querySelectorAll('[data-filter-list] > [data-brand]');
    filter.addEventListener('click', function(e){
      var b = e.target.closest('[data-brand]'); if(!b) return;
      filter.querySelectorAll('.chip').forEach(function(c){ c.classList.toggle('is-active', c===b); });
      var v = b.getAttribute('data-brand');
      items.forEach(function(it){ it.style.display = (!v || it.getAttribute('data-brand')===v) ? '' : 'none'; });
    });
  }

  // Copy link
  var toast = document.createElement('div'); toast.className='toast'; document.body.appendChild(toast);
  function say(m){ toast.textContent=m; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show')},1800); }
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click', function(){
      var u=b.getAttribute('data-copy');
      if(navigator.clipboard){ navigator.clipboard.writeText(u).then(function(){say('Link copied')}); }
      else { say(u); }
    });
  });

  // Search
  var overlay = document.querySelector('[data-search]');
  var input = document.querySelector('[data-search-input]');
  var results = document.querySelector('[data-search-results]');
  var index = null;
  function strip(s){ return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase(); }
  function open(){ overlay.hidden=false; input.focus(); if(!index){ fetch('/search.json').then(function(r){return r.json()}).then(function(d){ index=d; render(input.value); }); } }
  function close(){ overlay.hidden=true; }
  function render(q){
    if(!index) return;
    q = strip(q.trim());
    var list = q ? index.filter(function(r){ return strip(r.text).indexOf(q)>-1; }) : index.slice(0,8);
    results.innerHTML = list.length ? list.slice(0,12).map(function(r){
      return '<a href="'+r.url+'"><img src="'+r.img+'" alt=""><span><strong>'+r.title+'</strong><em>'+r.cat+' · '+r.brand+' · '+r.rating+'/5</em></span></a>';
    }).join('') : '<div class="search-empty">No results for “'+q+'”. Try a brand name or a product type.</div>';
  }
  document.querySelectorAll('[data-search-open]').forEach(function(b){ b.addEventListener('click', open); });
  document.querySelector('[data-search-close]').addEventListener('click', close);
  overlay.addEventListener('click', function(e){ if(e.target===overlay) close(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); if(e.key==='/' && overlay.hidden && document.activeElement.tagName!=='INPUT'){ e.preventDefault(); open(); } });
  input.addEventListener('input', function(){ render(input.value); });
})();
`;

// ---------- Write files ----------
write("index.html", homePage());
categories.forEach((c) => write(`${c.slug}/index.html`, categoryPage(c)));
reviews.forEach((r) => write(`review/${r.slug}/index.html`, reviewPage(r)));
write("about/index.html", simplePage({ slug: "about", title: "About Shelfie Club", description: "Shelfie Club is an independent review site for skincare, makeup, fragrance, wax melts and candles: real use, real photos, clear scores.", html: aboutHtml }));
write("how-we-review/index.html", simplePage({ slug: "how-we-review", title: "How we review & disclosures", description: "Our five-criteria scoring scale, minimum testing times, affiliate policy and how we handle gifted products.", html: policyHtml }));
write("contact/index.html", simplePage({ slug: "contact", title: "Contact", description: "Suggest a product, work with us or send feedback to Shelfie Club.", html: contactHtml }));
write(
  "404.html",
  layout({
    title: "Page not found",
    description: "The page you are looking for does not exist.",
    canonical: "/404.html",
    body: `<section class="wrap nf"><h1>404</h1><p class="lead">This page does not exist or has moved.</p><a class="btn" href="/">Back to home</a></section>`,
  })
);
write("assets/css/style.css", css);
write("assets/js/main.js", js);
write(
  "search.json",
  JSON.stringify(
    reviews.map((r) => ({
      url: reviewUrl(r),
      title: r.name,
      brand: r.brand,
      cat: catOf(r.category).name,
      rating: r.rating.toFixed(1),
      img: IMG + r.hero,
      text: [r.name, r.brand, r.title, r.excerpt, catOf(r.category).name, Object.values(r.specs).join(" ")].join(" "),
    }))
  )
);
const staticPages = [
  { url: "/about/", title: "About Shelfie Club" },
  { url: "/how-we-review/", title: "How we review & disclosures" },
  { url: "/contact/", title: "Contact & product submissions" },
  { url: "/sitemap/", title: "Sitemap" },
];
const newestDate = (list) => list.map((r) => r.date).sort().pop();
const latest = newestDate(reviews);

const sitemapHtml = `
<p class="lead">Every page on Shelfie Club, grouped by category. Reviews are listed newest first.</p>
${categories
  .map((c) => {
    const list = reviews.filter((r) => r.category === c.slug).sort(byDate);
    return `<h2><a href="${catUrl(c)}">${esc(c.name)}</a> <span class="muted small">(${list.length} reviews)</span></h2>
<ul>${list.map((r) => `<li><a href="${reviewUrl(r)}">${esc(r.name)}</a> <span class="muted small">· ${fmtDate(r.date)} · ${r.rating.toFixed(1)}/5</span></li>`).join("")}</ul>`;
  })
  .join("")}
<h2>Pages</h2>
<ul><li><a href="/">Home</a></li>${staticPages
  .filter((p) => p.url !== "/sitemap/")
  .map((p) => `<li><a href="${p.url}">${esc(p.title)}</a></li>`)
  .join("")}</ul>
<p class="muted small">Search engines: <a href="/sitemap.xml">sitemap.xml</a> · <a href="/robots.txt">robots.txt</a></p>`;
write("sitemap/index.html", simplePage({ slug: "sitemap", title: "Sitemap", description: `All pages on ${site.name}: ${reviews.length} reviews across ${categories.length} categories, plus about, review policy and contact pages.`, html: sitemapHtml }));

write("CNAME", site.domain + "\n");
write(".nojekyll", "");
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);

const sitemapEntries = [
  { url: "/", lastmod: latest, changefreq: "daily", priority: "1.0" },
  ...categories.map((c) => {
    const list = reviews.filter((r) => r.category === c.slug);
    return { url: catUrl(c), lastmod: list.length ? newestDate(list) : latest, changefreq: "daily", priority: "0.8" };
  }),
  ...[...reviews].sort(byDate).map((r) => ({
    url: reviewUrl(r),
    lastmod: r.date,
    changefreq: "monthly",
    priority: "0.7",
    images: [...new Set([r.hero, ...r.gallery])].map((img) => ({ loc: site.url + IMG + img, title: r.name })),
  })),
  ...staticPages.map((p) => ({ url: p.url, lastmod: latest, changefreq: "monthly", priority: p.url === "/sitemap/" ? "0.3" : "0.5" })),
];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .map(
    (e) =>
      `  <url>\n    <loc>${site.url}${e.url}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>${(e.images || [])
        .map((i) => `\n    <image:image><image:loc>${i.loc}</image:loc><image:title>${esc(i.title)}</image:title></image:image>`)
        .join("")}\n  </url>`
  )
  .join("\n")}
</urlset>
`
);
console.log(`Generated ${1 + categories.length + reviews.length + staticPages.length + 1} pages in ${OUT}`);
