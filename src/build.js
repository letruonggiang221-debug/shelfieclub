// Sinh toàn bộ site tĩnh từ src/data.js vào thư mục dist/ (ảnh lấy từ assets/img).
// Chạy: node src/build.js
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
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};
const byDate = (a, b) => (a.date < b.date ? 1 : -1);

function stars(rating, size = "") {
  const pct = Math.round((rating / 5) * 100);
  return `<span class="stars ${size}" aria-label="${rating} trên 5 sao" title="${rating}/5"><span class="stars-bg">★★★★★</span><span class="stars-fg" style="width:${pct}%">★★★★★</span></span>`;
}

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

function layout({ title, description, canonical, body, image, jsonld, bodyClass = "" }) {
  const fullTitle = title === site.name ? `${site.name} – ${site.tagline}` : `${title} | ${site.name}`;
  const ogImage = site.url + (image ? IMG + image : IMG + "cosmetics-pink.jpg");
  return `<!DOCTYPE html>
<html lang="vi">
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
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Bỏ qua điều hướng</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${site.name} – trang chủ">
      <span class="brand-mark">S</span><span class="brand-name">Shelfie<em>Club</em></span>
    </a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle" aria-hidden="true">
    <label for="nav-toggle" class="nav-burger" aria-label="Mở menu"><span></span><span></span><span></span></label>
    <nav class="nav" aria-label="Chính">
      ${categories.map((c) => `<a href="${catUrl(c)}">${c.name}</a>`).join("")}
      <a href="/gioi-thieu/">Giới thiệu</a>
      <a href="/lien-he/">Liên hệ</a>
    </nav>
    <button class="search-btn" type="button" data-search-open aria-label="Tìm kiếm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <span>Tìm</span>
    </button>
  </div>
</header>
<div class="search-overlay" data-search hidden>
  <div class="search-box">
    <div class="search-row">
      <input type="search" data-search-input placeholder="Tìm sản phẩm, thương hiệu, mùi hương..." autocomplete="off" aria-label="Tìm kiếm">
      <button type="button" data-search-close aria-label="Đóng">✕</button>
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
      <a class="brand" href="/"><span class="brand-mark">S</span><span class="brand-name">Shelfie<em>Club</em></span></a>
      <p class="muted">${esc(site.tagline)}. Mọi sản phẩm đều được dùng thật trước khi viết; điểm số là ý kiến cá nhân của đội ngũ Shelfie Club.</p>
    </div>
    <div>
      <h4>Chuyên mục</h4>
      ${categories.map((c) => `<a href="${catUrl(c)}">${c.name}</a>`).join("")}
    </div>
    <div>
      <h4>Shelfie Club</h4>
      <a href="/gioi-thieu/">Giới thiệu</a>
      <a href="/chinh-sach/">Cách chấm điểm &amp; minh bạch</a>
      <a href="/lien-he/">Liên hệ &amp; gửi sản phẩm</a>
    </div>
    <div>
      <h4>Theo dõi</h4>
      <a href="mailto:${site.email}">${site.email}</a>
      <p class="muted small">Ảnh minh hoạ từ Unsplash (giấy phép Unsplash). Video review nhúng từ YouTube thuộc về các tác giả tương ứng.</p>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <span>© ${new Date().getFullYear()} ${site.name} · ${site.domain}</span>
    <a href="/chinh-sach/">Tuyên bố tiếp thị liên kết</a>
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
  <button type="button" class="video-poster" aria-label="Phát video: ${esc(title)}">
    <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
    <span class="play"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.5C4 2.3 2.3 4.8 1.5 7.7.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.5c2.9-.8 4.6-3.3 5.4-6.2C67.9 35 68 24 68 24s-.1-11-1.5-16.3z" fill="#f00"/><path d="M45 24 27 14v20" fill="#fff"/></svg></span>
  </button>
</div>`;
}

// ---------- Trang chủ ----------
function homePage() {
  const sorted = [...reviews].sort(byDate);
  const featured = sorted[0];
  const latest = sorted.slice(1, 7);
  const top = [...reviews].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow">Review thật · Dùng thật · Chấm điểm rõ ràng</p>
      <h1>Mỹ phẩm, nước hoa &amp; sáp thơm<br><em>đáng mua hay không?</em></h1>
      <p class="lead">Shelfie Club dùng từng sản phẩm ít nhất 2 tuần, chụp ảnh thật, quay video và chấm điểm theo 5 tiêu chí trước khi nói với bạn có nên mua hay không.</p>
      <div class="hero-cta">
        ${categories.map((c) => `<a class="btn btn-ghost" href="${catUrl(c)}">${c.icon} ${c.name}</a>`).join("")}
      </div>
      <div class="hero-stats">
        <div><strong>${reviews.length}</strong><span>bài review chi tiết</span></div>
        <div><strong>${reviews.reduce((n, r) => n + r.videos.length, 0)}</strong><span>video review</span></div>
        <div><strong>5</strong><span>tiêu chí chấm điểm</span></div>
      </div>
    </div>
    <div class="hero-art">
      <img class="art a1" src="${IMG}perfume-spray.jpg" alt="Nước hoa" width="600" height="800">
      <img class="art a2" src="${IMG}the-ordinary.jpg" alt="Mỹ phẩm" width="600" height="600" loading="lazy">
      <img class="art a3" src="${IMG}candle-jar-match.jpg" alt="Nến thơm" width="600" height="600" loading="lazy">
    </div>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>Review mới nhất</h2><p class="muted">Bài viết gần đây, mỗi bài kèm ảnh thật và video.</p></div>
  <div class="feature-grid">
    ${card(featured, { big: true })}
    <div class="cards cards-2">${latest.slice(0, 4).map((r) => card(r)).join("")}</div>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>Chuyên mục</h2></div>
  <div class="cat-grid">
    ${categories
      .map(
        (c) => `<a class="cat-tile" href="${catUrl(c)}" style="--bg:url(${IMG}${c.cover})">
      <span class="cat-icon">${c.icon}</span>
      <span class="cat-name">${c.name}</span>
      <span class="cat-short">${esc(c.short)} · ${reviews.filter((r) => r.category === c.slug).length} bài</span>
    </a>`
      )
      .join("")}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="section-head"><h2>Điểm cao nhất tháng này</h2><p class="muted">Những sản phẩm chúng tôi sẵn sàng mua lại bằng tiền túi.</p></div>
    <div class="cards cards-3">${top.map((r) => card(r)).join("")}</div>
  </div>
</section>

<section class="wrap section how">
  <div class="how-grid">
    <div>
      <h2>Cách chúng tôi review</h2>
      <p>Không có review nào viết sau 1 ngày dùng. Mỗi sản phẩm được dùng tối thiểu 2 tuần (nước hoa: tối thiểu 10 lần xịt ở điều kiện khác nhau; nến &amp; sáp: đốt hết hoặc tối thiểu 20 giờ).</p>
      <a class="btn" href="/chinh-sach/">Đọc tiêu chí chấm điểm</a>
    </div>
    <ol class="steps">
      <li><strong>Mua hoặc nhận sản phẩm</strong><span>Sản phẩm được tặng sẽ ghi rõ trong bài.</span></li>
      <li><strong>Dùng thật, ghi chép hằng ngày</strong><span>Ảnh chụp cùng điều kiện ánh sáng để so sánh.</span></li>
      <li><strong>Chấm 5 tiêu chí</strong><span>Mỗi tiêu chí 0–5 điểm, điểm tổng là ý kiến cuối cùng.</span></li>
      <li><strong>Trả lời: có nên mua?</strong><span>Và gợi ý lựa chọn thay thế nếu không.</span></li>
    </ol>
  </div>
</section>

<section class="wrap section">
  <div class="section-head"><h2>Tất cả bài review</h2></div>
  <div class="cards cards-3">${sorted.slice(7).map((r) => card(r)).join("")}${latest.slice(4).map((r) => card(r)).join("")}</div>
</section>

<section class="newsletter">
  <div class="wrap newsletter-inner">
    <div>
      <h2>Có sản phẩm muốn chúng tôi review?</h2>
      <p class="muted">Gửi tên sản phẩm, chúng tôi sẽ ưu tiên những món được hỏi nhiều nhất.</p>
    </div>
    <a class="btn btn-light" href="/lien-he/">Gửi đề xuất</a>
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

// ---------- Trang chuyên mục ----------
function categoryPage(c) {
  const list = reviews.filter((r) => r.category === c.slug).sort(byDate);
  const brands = [...new Set(list.map((r) => r.brand))];
  const body = `
<section class="cat-hero" style="--bg:url(${IMG}${c.cover})">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Trang chủ</a> › <span>${c.name}</span></nav>
    <h1>${c.icon} ${c.name}</h1>
    <p class="lead">${esc(c.description)}</p>
  </div>
</section>
<section class="wrap section">
  <div class="filter-row" data-filter>
    <button class="chip is-active" type="button" data-brand="">Tất cả (${list.length})</button>
    ${brands.map((b) => `<button class="chip" type="button" data-brand="${esc(b)}">${esc(b)}</button>`).join("")}
  </div>
  <div class="cards cards-3" data-filter-list>
    ${list.map((r) => `<div data-brand="${esc(r.brand)}">${card(r)}</div>`).join("")}
  </div>
</section>`;
  return layout({
    title: `Review ${c.name.toLowerCase()}`,
    description: `${c.description} Tất cả bài review ${c.name.toLowerCase()} trên Shelfie Club.`,
    canonical: catUrl(c),
    body,
    image: c.cover,
  });
}

// ---------- Trang review ----------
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
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Trang chủ</a> › <a href="${catUrl(c)}">${c.name}</a> › <span>${esc(r.brand)}</span></nav>
    <h1>${esc(r.title)}</h1>
    <p class="lead">${esc(r.excerpt)}</p>
    <div class="review-meta">
      <span class="rating-big">${stars(r.rating, "lg")}<strong>${r.rating.toFixed(1)}</strong>/5</span>
      <span>Bởi <strong>${site.author}</strong></span>
      <time datetime="${r.date}">Cập nhật ${fmtDate(r.date)}</time>
      <a class="chip chip-cat" href="${catUrl(c)}">${c.icon} ${c.name}</a>
    </div>
  </header>

  <figure class="review-hero wrap">
    <img src="${IMG}${r.hero}" alt="${esc(r.name)}" width="1200" height="800">
    <figcaption>${esc(r.name)} · ảnh minh hoạ</figcaption>
  </figure>

  <div class="wrap review-grid">
    <div class="review-main">
      <aside class="summary">
        <h2>Tóm tắt nhanh</h2>
        <div class="summary-grid">
          <div><span class="label">Điểm tổng</span><span class="value">${r.rating.toFixed(1)}/5</span></div>
          <div><span class="label">Giá tham khảo</span><span class="value">${esc(r.price)}</span></div>
          <div><span class="label">Hợp với</span><span class="value">${esc(r.bestFor)}</span></div>
        </div>
        <p class="verdict-short">${esc(r.verdict)}</p>
      </aside>

      <section class="scores">
        <h2>Điểm chi tiết</h2>
        ${scoreRows}
      </section>

      <section class="proscons">
        <div class="pros"><h3>Ưu điểm</h3><ul>${r.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        <div class="cons"><h3>Nhược điểm</h3><ul>${r.cons.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
      </section>

      ${r.sections
        .map((s) => `<section class="prose"><h2>${esc(s.h)}</h2>${s.p.map((p) => `<p>${esc(p)}</p>`).join("")}</section>`)
        .join("")}

      <section class="gallery">
        <h2>Hình ảnh</h2>
        <div class="gallery-grid">
          ${r.gallery.map((g, i) => `<a href="${IMG}${g}" target="_blank" rel="noopener"><img src="${IMG}${g}" alt="${esc(r.name)} – ảnh ${i + 1}" loading="lazy" width="600" height="450"></a>`).join("")}
        </div>
        <p class="muted small">Ảnh minh hoạ sản phẩm; bao bì thực tế có thể khác theo lô hàng.</p>
      </section>

      <section class="videos">
        <h2>Video review</h2>
        <div class="video-grid">
          ${r.videos.map((v, i) => videoEmbed(v, `${r.name} – video ${i + 1}`)).join("")}
        </div>
        <p class="muted small">Video nhúng từ YouTube để bạn tham khảo thêm góc nhìn; nội dung thuộc về tác giả video.</p>
      </section>

      <section class="specs">
        <h2>Thông số</h2>
        <table>${Object.entries(r.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
      </section>

      <section class="verdict">
        <h2>Kết luận: có nên mua?</h2>
        <div class="verdict-box">
          <div class="verdict-score">${r.rating.toFixed(1)}<small>/5</small>${stars(r.rating)}</div>
          <p>${esc(r.verdict)}</p>
        </div>
      </section>

      <div class="share">
        <span>Chia sẻ:</span>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(site.url + reviewUrl(r))}" target="_blank" rel="noopener">Facebook</a>
        <a href="https://twitter.com/intent/tweet?url=${encodeURIComponent(site.url + reviewUrl(r))}&text=${encodeURIComponent(r.title)}" target="_blank" rel="noopener">X</a>
        <button type="button" data-copy="${site.url}${reviewUrl(r)}">Sao chép link</button>
      </div>
    </div>

    <aside class="review-side">
      <div class="side-box">
        <h3>Trong chuyên mục ${c.name}</h3>
        ${related.map((x) => `<a class="side-item" href="${reviewUrl(x)}"><img src="${IMG}${x.hero}" alt="" loading="lazy" width="120" height="90"><span><strong>${esc(x.name)}</strong><em>${x.rating.toFixed(1)}/5</em></span></a>`).join("")}
        <a class="btn btn-ghost btn-block" href="${catUrl(c)}">Xem tất cả ${c.name.toLowerCase()}</a>
      </div>
      <div class="side-box side-note">
        <h3>Minh bạch</h3>
        <p class="small">Shelfie Club tự mua sản phẩm trừ khi ghi rõ là hàng tặng. Một số link có thể là link tiếp thị liên kết, không ảnh hưởng đến điểm số. <a href="/chinh-sach/">Đọc thêm</a>.</p>
      </div>
    </aside>
  </div>
</article>

<section class="wrap section">
  <div class="section-head"><h2>Đọc tiếp</h2></div>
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

// ---------- Trang tĩnh ----------
function simplePage({ slug, title, description, html, image }) {
  const body = `<section class="wrap section page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Trang chủ</a> › <span>${esc(title)}</span></nav>
  <h1>${esc(title)}</h1>
  <div class="prose page-prose">${html}</div>
</section>`;
  return layout({ title, description, canonical: `/${slug}/`, body, image });
}

const aboutHtml = `
<p class="lead">Shelfie Club là trang review độc lập về mỹ phẩm, nước hoa và sáp thơm tại Việt Nam. Chúng tôi viết cho người mua hàng: ngắn gọn ở phần kết luận, chi tiết ở phần trải nghiệm, và luôn trả lời câu hỏi "có nên mua không".</p>
<h2>Vì sao có Shelfie Club?</h2>
<p>Phần lớn review trên mạng là bài quảng cáo hoặc đánh giá sau một ngày dùng. Chúng tôi muốn làm khác: dùng đủ lâu, chụp ảnh cùng điều kiện, quay video, so sánh với sản phẩm cùng phân khúc và nói rõ ai nên mua, ai nên bỏ qua.</p>
<h2>Chúng tôi review gì?</h2>
<ul>
<li><strong>Mỹ phẩm:</strong> skincare, chống nắng, trang điểm; ưu tiên sản phẩm bán tại Việt Nam.</li>
<li><strong>Nước hoa:</strong> nam, nữ, unisex; đánh giá theo tầng hương, lưu hương, độ tỏa, dịp dùng.</li>
<li><strong>Sáp thơm &amp; nến:</strong> wax melts, nến thơm, sáp handmade; đánh giá theo độ tỏa, thời gian dùng và giá mỗi giờ thơm.</li>
</ul>
<h2>Đội ngũ</h2>
<p>Shelfie Club được vận hành bởi một nhóm nhỏ yêu thích mỹ phẩm và mùi hương. Mọi bài viết đều do người dùng thật viết, không dùng nội dung tự động.</p>
<p>Liên hệ hợp tác, gửi sản phẩm hoặc góp ý: <a href="mailto:${site.email}">${site.email}</a>.</p>`;

const policyHtml = `
<p class="lead">Trang này giải thích cách Shelfie Club chấm điểm, cách chúng tôi kiếm tiền và những gì chúng tôi cam kết với bạn đọc.</p>
<h2>Thang điểm</h2>
<p>Mỗi sản phẩm được chấm 5 tiêu chí, mỗi tiêu chí từ 0 đến 5 điểm (nửa điểm được chấp nhận). Điểm tổng là đánh giá chung của người review, không phải trung bình cộng máy móc, vì một tiêu chí quan trọng hơn các tiêu chí khác tùy loại sản phẩm.</p>
<table>
<tr><th>Mỹ phẩm</th><td>Hiệu quả · Kết cấu · Thành phần · Giá / giá trị · Bao bì</td></tr>
<tr><th>Nước hoa</th><td>Mùi hương · Lưu hương · Độ tỏa · Giá / giá trị · Thiết kế</td></tr>
<tr><th>Sáp thơm &amp; nến</th><td>Mùi hương · Độ tỏa · Thời gian dùng · Giá / giá trị · Bao bì</td></tr>
</table>
<p><strong>5.0</strong> xuất sắc, sẵn sàng mua lại · <strong>4.0–4.5</strong> rất tốt, có vài điểm trừ nhỏ · <strong>3.0–3.5</strong> ổn, chỉ hợp một nhóm người dùng · <strong>dưới 3.0</strong> không khuyên mua.</p>
<h2>Thời gian thử tối thiểu</h2>
<ul>
<li>Skincare: 4 tuần; chống nắng và trang điểm: 2 tuần.</li>
<li>Nước hoa: tối thiểu 10 lần dùng ở điều kiện khác nhau (ngày nóng, phòng lạnh, buổi tối).</li>
<li>Nến &amp; sáp thơm: đốt hết hoặc tối thiểu 20 giờ, thử ở ít nhất 2 kích thước phòng.</li>
</ul>
<h2>Tiếp thị liên kết (affiliate)</h2>
<p>Một số link trong bài có thể là link tiếp thị liên kết. Nếu bạn mua qua link đó, Shelfie Club nhận một khoản hoa hồng nhỏ, bạn không trả thêm tiền. Hoa hồng không ảnh hưởng đến điểm số hay kết luận; chúng tôi vẫn chấm thấp và nói không nên mua khi sản phẩm không xứng đáng.</p>
<h2>Sản phẩm được tặng</h2>
<p>Khi nhãn hàng gửi sản phẩm, bài review sẽ ghi rõ "sản phẩm do hãng gửi". Chúng tôi không nhận tiền để viết bài review tích cực và không cho nhãn hàng duyệt bài trước khi đăng.</p>
<h2>Ảnh và video</h2>
<p>Ảnh trong bài gồm ảnh chúng tôi chụp và ảnh minh hoạ từ Unsplash theo giấy phép Unsplash. Video review được nhúng từ YouTube để bạn tham khảo thêm góc nhìn; bản quyền thuộc về tác giả video. Nếu bạn là tác giả và không muốn video xuất hiện trên Shelfie Club, hãy email cho chúng tôi.</p>
<h2>Miễn trừ trách nhiệm</h2>
<p>Review là trải nghiệm cá nhân trên một loại da, một gu mùi cụ thể. Mỹ phẩm có thể gây kích ứng với người khác; hãy thử trên vùng da nhỏ trước khi dùng. Giá tham khảo tại thời điểm viết bài và có thể thay đổi.</p>`;

const contactHtml = `
<p class="lead">Bạn muốn chúng tôi review một sản phẩm, muốn hợp tác, hoặc thấy bài viết có điểm chưa đúng? Viết cho chúng tôi.</p>
<div class="contact-grid">
  <div class="side-box">
    <h3>Email</h3>
    <p><a href="mailto:${site.email}">${site.email}</a></p>
    <p class="small muted">Trả lời trong 2–3 ngày làm việc.</p>
  </div>
  <div class="side-box">
    <h3>Gửi sản phẩm để review</h3>
    <p class="small">Chúng tôi nhận sản phẩm từ nhãn hàng với điều kiện: bài viết ghi rõ nguồn, hãng không duyệt bài trước, điểm số là của chúng tôi. Email trước khi gửi hàng.</p>
  </div>
  <div class="side-box">
    <h3>Đề xuất sản phẩm</h3>
    <p class="small">Gửi tên sản phẩm bạn đang phân vân. Những món được hỏi nhiều nhất sẽ được review trước.</p>
  </div>
</div>
<form class="contact-form" action="mailto:${site.email}" method="post" enctype="text/plain">
  <label>Tên của bạn<input type="text" name="ten" required></label>
  <label>Email<input type="email" name="email" required></label>
  <label>Nội dung<textarea name="noidung" rows="5" required placeholder="Ví dụ: Nhờ review kem chống nắng Skin1004 Centella..."></textarea></label>
  <button class="btn" type="submit">Gửi email</button>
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
.brand-mark{width:36px;height:36px;border-radius:10px;background:var(--accent);color:#fff;display:grid;place-items:center;font-family:var(--serif);font-weight:700;font-size:1.2rem}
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
.site-footer .brand{color:#fff}.site-footer h4{color:#fff;font-family:var(--font);font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:12px}
.site-footer a{color:#d8cfc8;display:block;margin-bottom:8px}.site-footer a:hover{color:#fff}.site-footer .brand{display:inline-flex;margin-bottom:12px}
.site-footer .muted{color:#9f948c}
.footer-bottom{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid #352c27;margin-top:36px;padding:18px 0;font-size:.85rem;color:#9f948c}.footer-bottom a{display:inline;margin:0}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 18px;border-radius:999px;font-size:.9rem;z-index:100;opacity:0;transition:.2s;pointer-events:none}.toast.show{opacity:1}
.nf{text-align:center;padding:80px 0}.nf h1{font-size:5rem}
`;

// ---------- JS ----------
const js = `
(function(){
  // Video: chỉ tải iframe YouTube khi bấm play
  document.querySelectorAll('[data-video]').forEach(function(box){
    box.querySelector('.video-poster').addEventListener('click', function(){
      var id = box.getAttribute('data-video');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.title = 'Video review YouTube';
      box.innerHTML = '';
      box.appendChild(f);
    });
  });

  // Lọc theo thương hiệu ở trang chuyên mục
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

  // Sao chép link
  var toast = document.createElement('div'); toast.className='toast'; document.body.appendChild(toast);
  function say(m){ toast.textContent=m; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show')},1800); }
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click', function(){
      var u=b.getAttribute('data-copy');
      if(navigator.clipboard){ navigator.clipboard.writeText(u).then(function(){say('Đã sao chép link')}); }
      else { say(u); }
    });
  });

  // Tìm kiếm
  var overlay = document.querySelector('[data-search]');
  var input = document.querySelector('[data-search-input]');
  var results = document.querySelector('[data-search-results]');
  var index = null;
  function strip(s){ return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase(); }
  function open(){ overlay.hidden=false; input.focus(); if(!index){ fetch('/search.json').then(function(r){return r.json()}).then(function(d){ index=d; render(input.value); }); } }
  function close(){ overlay.hidden=true; }
  function render(q){
    if(!index) return;
    q = strip(q.trim());
    var list = q ? index.filter(function(r){ return strip(r.text).indexOf(q)>-1; }) : index.slice(0,8);
    results.innerHTML = list.length ? list.slice(0,12).map(function(r){
      return '<a href="'+r.url+'"><img src="'+r.img+'" alt=""><span><strong>'+r.title+'</strong><em>'+r.cat+' · '+r.brand+' · '+r.rating+'/5</em></span></a>';
    }).join('') : '<div class="search-empty">Không tìm thấy “'+q+'”. Thử tên thương hiệu hoặc loại sản phẩm.</div>';
  }
  document.querySelectorAll('[data-search-open]').forEach(function(b){ b.addEventListener('click', open); });
  document.querySelector('[data-search-close]').addEventListener('click', close);
  overlay.addEventListener('click', function(e){ if(e.target===overlay) close(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); if(e.key==='/' && overlay.hidden && document.activeElement.tagName!=='INPUT'){ e.preventDefault(); open(); } });
  input.addEventListener('input', function(){ render(input.value); });
})();
`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7a2e4a"/><text x="32" y="44" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="38" fill="#fff">S</text></svg>`;

// ---------- Ghi file ----------
write("index.html", homePage());
categories.forEach((c) => write(`${c.slug}/index.html`, categoryPage(c)));
reviews.forEach((r) => write(`review/${r.slug}/index.html`, reviewPage(r)));
write("gioi-thieu/index.html", simplePage({ slug: "gioi-thieu", title: "Giới thiệu Shelfie Club", description: "Shelfie Club là trang review độc lập về mỹ phẩm, nước hoa và sáp thơm: dùng thật, chụp ảnh thật, chấm điểm rõ ràng.", html: aboutHtml }));
write("chinh-sach/index.html", simplePage({ slug: "chinh-sach", title: "Cách chấm điểm & minh bạch", description: "Thang điểm 5 tiêu chí, thời gian thử tối thiểu, chính sách tiếp thị liên kết và sản phẩm được tặng của Shelfie Club.", html: policyHtml }));
write("lien-he/index.html", simplePage({ slug: "lien-he", title: "Liên hệ", description: "Gửi đề xuất sản phẩm, hợp tác hoặc góp ý cho Shelfie Club.", html: contactHtml }));
write(
  "404.html",
  layout({
    title: "Không tìm thấy trang",
    description: "Trang bạn tìm không tồn tại.",
    canonical: "/404.html",
    body: `<section class="wrap nf"><h1>404</h1><p class="lead">Trang này không tồn tại hoặc đã được chuyển đi.</p><a class="btn" href="/">Về trang chủ</a></section>`,
  })
);
write("assets/css/style.css", css);
write("assets/js/main.js", js);
write("assets/img/favicon.svg", favicon);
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
write("CNAME", site.domain + "\n");
write(".nojekyll", "");
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
const urls = ["/", ...categories.map(catUrl), ...reviews.map(reviewUrl), "/gioi-thieu/", "/chinh-sach/", "/lien-he/"];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${site.url}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log(`Đã sinh ${1 + categories.length + reviews.length + 4} trang vào ${OUT}`);
