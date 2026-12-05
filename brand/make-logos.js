// Generates the Shelfie Club logo set (SVG) and a preview sheet.
// Usage: node make-logos.js [wordmarkWidth] [taglineWidth]
// The two optional numbers are measured text widths (at font-size 100)
// reported by preview.html; defaults are estimates.
const fs = require("fs"), p = require("path");
const ROOT = __dirname, OUT = p.join(ROOT, "svg");
fs.mkdirSync(OUT, { recursive: true });

const C = { plum: "#7a2e4a", plum2: "#9c3f63", gold: "#c8a24a", cream: "#faf6f1", ink: "#241d1a", muted: "#8a7f78", white: "#ffffff" };
const b64 = f => fs.readFileSync(p.join(ROOT, "fonts", f)).toString("base64");
const FONT_CSS = `@font-face{font-family:'Playfair Display';font-weight:700;src:url(data:font/woff2;base64,${b64("playfair-700.woff2")}) format('woff2')}
@font-face{font-family:'Be Vietnam Pro';font-weight:600;src:url(data:font/woff2;base64,${b64("bevietnam-600.woff2")}) format('woff2')}`;
const SERIF = "'Playfair Display',Georgia,serif", SANS = "'Be Vietnam Pro',Arial,sans-serif";

// Measured widths at font-size 100 (Shelfie Club in Playfair 700; tagline in Be Vietnam 600 with 0.22em tracking)
const W_WORD = Number(process.argv[2]) || 588;
const W_TAG = Number(process.argv[3]) || 1330;
const TAGLINE = "BEAUTY · FRAGRANCE · HOME SCENTS";

// Icon: three products on a shelf. Drawn in a 120x120 box.
function iconShapes({ fg, accent }) {
  return `<g fill="${fg}">
  <rect x="33" y="34" width="10" height="9" rx="2.5"/>
  <rect x="35.5" y="42" width="5" height="6"/>
  <rect x="26" y="47" width="24" height="37" rx="6"/>
  <rect x="55" y="57" width="22" height="7" rx="2.5"/>
  <rect x="56" y="65" width="20" height="19" rx="4"/>
  <rect x="83" y="56" width="18" height="28" rx="4"/>
  <rect x="91.25" y="48" width="1.5" height="8"/>
</g>
<path fill="${accent}" d="M92 33c4.2 5.3 6.4 8.9 6.4 12.2A6.4 6.4 0 0 1 92 51.6a6.4 6.4 0 0 1-6.4-6.4C85.6 41.9 87.8 38.3 92 33z"/>
<rect x="18" y="84" width="90" height="5" rx="2.5" fill="${accent}"/>`;
}
const tile = (fill, r = 28) => `<rect width="120" height="120" rx="${r}" fill="${fill}"/>`;

function svg(w, h, body, { fonts = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
${fonts ? `<style>${FONT_CSS}</style>\n` : ""}${body}
</svg>`;
}

// Icon variants
const iconColor = svg(120, 120, tile(C.plum) + iconShapes({ fg: C.cream, accent: C.gold }), { fonts: false });
const iconMonoPlum = svg(120, 120, iconShapes({ fg: C.plum, accent: C.plum }), { fonts: false });
const iconMonoWhite = svg(120, 120, iconShapes({ fg: C.white, accent: C.white }), { fonts: false });
const iconOutlineGold = svg(120, 120, tile(C.cream) + iconShapes({ fg: C.plum, accent: C.gold }), { fonts: false });

// Small icon (favicon, 16–32px): bolder shapes, no fine details
function smallShapes(fg, accent) {
  return `<g fill="${fg}">
  <rect x="24" y="34" width="12" height="8" rx="3"/>
  <rect x="20" y="44" width="20" height="40" rx="5"/>
  <rect x="48" y="60" width="22" height="24" rx="5"/>
  <rect x="80" y="54" width="20" height="30" rx="5"/>
</g>
<circle cx="90" cy="43" r="6" fill="${accent}"/>
<rect x="14" y="84" width="92" height="8" rx="4" fill="${accent}"/>`;
}
const favicon = svg(120, 120, tile(C.plum, 26) + smallShapes(C.cream, C.gold), { fonts: false });

// Wordmark pieces. Font-size 100 units: Shelfie Club.
function word(x, y, size, { ink, accent }) {
  return `<text x="${x}" y="${y}" font-family="${SERIF}" font-weight="700" font-size="${size}" letter-spacing="-0.02em" fill="${ink}">Shelfie <tspan fill="${accent}">Club</tspan></text>`;
}
function tag(x, y, size, color, anchor = "start") {
  return `<text x="${x}" y="${y}" font-family="${SANS}" font-weight="600" font-size="${size}" letter-spacing="0.22em" fill="${color}" text-anchor="${anchor}">${TAGLINE}</text>`;
}

// Horizontal lockup: icon 120 + gap 28 + wordmark (size 66) + tagline below.
function horizontal(theme) {
  const size = 66, tagSize = 12.5;
  const ww = W_WORD * size / 100, tw = W_TAG * tagSize / 100;
  const x = 148, w = Math.ceil(x + Math.max(ww, tw) + 8);
  const body = (theme.bg ? `<rect width="${w}" height="120" fill="${theme.bg}"/>` : "")
    + (theme.tileFill ? tile(theme.tileFill) : "") + iconShapes({ fg: theme.iconFg, accent: theme.iconAccent })
    + word(x, 70, size, theme) + tag(x + 2, 100, tagSize, theme.tagColor);
  return svg(w, 120, body);
}
// Stacked lockup: icon centered, wordmark + tagline under it.
function stacked(theme) {
  const size = 60, tagSize = 11.5, w = 440, h = 300;
  const body = (theme.bg ? `<rect width="${w}" height="${h}" fill="${theme.bg}"/>` : "")
    + `<g transform="translate(${(w - 120) / 2} 0)">${theme.tileFill ? tile(theme.tileFill) : ""}${iconShapes({ fg: theme.iconFg, accent: theme.iconAccent })}</g>`
    + `<text x="${w / 2}" y="212" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="${size}" letter-spacing="-0.02em" fill="${theme.ink}">Shelfie <tspan fill="${theme.accent}">Club</tspan></text>`
    + tag(w / 2, 250, tagSize, theme.tagColor, "middle");
  return svg(w, h, body);
}
function wordmarkOnly(theme) {
  const size = 100, ww = Math.ceil(W_WORD);
  return svg(ww + 10, 130, (theme.bg ? `<rect width="${ww + 10}" height="130" fill="${theme.bg}"/>` : "") + word(4, 100, size, theme));
}

const light = { ink: C.ink, accent: C.plum, tagColor: C.muted, tileFill: C.plum, iconFg: C.cream, iconAccent: C.gold };
const dark = { bg: C.ink, ink: C.cream, accent: C.gold, tagColor: "#b9ada5", tileFill: C.plum, iconFg: C.cream, iconAccent: C.gold };
const onPlum = { bg: C.plum, ink: C.white, accent: C.gold, tagColor: "#e9c9d5", tileFill: null, iconFg: C.white, iconAccent: C.gold };
const monoPlum = { ink: C.plum, accent: C.plum, tagColor: C.plum, tileFill: null, iconFg: C.plum, iconAccent: C.plum };
const monoWhite = { ink: C.white, accent: C.white, tagColor: C.white, tileFill: null, iconFg: C.white, iconAccent: C.white };

const files = {
  "logo-primary.svg": horizontal(light),
  "logo-primary-dark.svg": horizontal(dark),
  "logo-primary-on-plum.svg": horizontal(onPlum),
  "logo-primary-mono-plum.svg": horizontal(monoPlum),
  "logo-primary-mono-white.svg": horizontal(monoWhite),
  "logo-stacked.svg": stacked(light),
  "logo-stacked-dark.svg": stacked(dark),
  "logo-stacked-on-plum.svg": stacked(onPlum),
  "logo-wordmark.svg": wordmarkOnly(light),
  "logo-wordmark-dark.svg": wordmarkOnly({ ...dark, bg: null }),
  "logo-icon.svg": iconColor,
  "logo-icon-mono-plum.svg": iconMonoPlum,
  "logo-icon-mono-white.svg": iconMonoWhite,
  "logo-icon-cream.svg": iconOutlineGold,
  "favicon.svg": favicon,
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(p.join(OUT, n), s);

// Social avatar (1:1) and cover (1200x630)
fs.writeFileSync(p.join(OUT, "social-avatar.svg"), svg(120, 120, `<rect width="120" height="120" fill="${C.plum}"/>` + iconShapes({ fg: C.cream, accent: C.gold }), { fonts: false }));
fs.writeFileSync(p.join(OUT, "social-cover.svg"), svg(1200, 630,
  `<rect width="1200" height="630" fill="${C.cream}"/>
<circle cx="1040" cy="90" r="260" fill="#f1e9df"/>
<circle cx="140" cy="600" r="200" fill="#f1e9df"/>
<g transform="translate(486 92) scale(1.9)">${tile(C.plum)}${iconShapes({ fg: C.cream, accent: C.gold })}</g>
<text x="600" y="438" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="104" letter-spacing="-0.02em" fill="${C.ink}">Shelfie <tspan fill="${C.plum}">Club</tspan></text>
<text x="600" y="492" text-anchor="middle" font-family="${SANS}" font-weight="600" font-size="19" letter-spacing="0.22em" fill="${C.muted}">${TAGLINE}</text>
<text x="600" y="566" text-anchor="middle" font-family="${SANS}" font-weight="600" font-size="24" fill="${C.plum}">shelfieclubs.store</text>`));

// Preview sheet
const cell = (title, file, bg, h = 150) => `<figure style="background:${bg}"><img src="svg/${file}" style="max-height:${h}px"><figcaption>${title}<br><small>${file}</small></figcaption></figure>`;
const sheet = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Shelfie Club – logo set</title>
<style>${FONT_CSS}
body{margin:0;background:#eee9e2;font-family:${SANS};color:${C.ink};padding:28px}
h1{font-family:${SERIF};margin:0 0 4px}p{margin:0 0 20px;color:${C.muted}}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
figure{margin:0;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:200px;border:1px solid #ddd3c8}
figure img{max-width:100%}figcaption{font-size:13px;text-align:center;color:${C.muted};background:#fff;padding:4px 10px;border-radius:8px}
.sizes{display:flex;gap:24px;align-items:flex-end}.sizes div{text-align:center;font-size:11px;color:${C.muted}}
.swatches{display:flex;gap:10px;margin:14px 0 24px}.swatches div{width:110px;height:64px;border-radius:12px;display:flex;align-items:flex-end;padding:8px;box-sizing:border-box;font-size:11px;color:#fff}
#measure{position:absolute;left:-9999px;top:0;white-space:pre}
</style></head><body>
<h1>Shelfie Club — bộ logo</h1><p>Màu lấy từ site: mận (plum) #7a2e4a · vàng (gold) #c8a24a · kem #faf6f1 · mực #241d1a. Chữ: Playfair Display 700 + Be Vietnam Pro 600.</p>
<div class="swatches"><div style="background:#7a2e4a">Plum #7a2e4a</div><div style="background:#9c3f63">Plum light #9c3f63</div><div style="background:#c8a24a">Gold #c8a24a</div><div style="background:#faf6f1;color:#241d1a;border:1px solid #ddd">Cream #faf6f1</div><div style="background:#241d1a">Ink #241d1a</div></div>
<div class="grid">
${cell("Logo chính (ngang)", "logo-primary.svg", C.cream)}
${cell("Logo chính – nền tối", "logo-primary-dark.svg", C.ink)}
${cell("Logo chính – nền mận", "logo-primary-on-plum.svg", C.plum)}
${cell("Logo dọc (stacked)", "logo-stacked.svg", C.cream, 220)}
${cell("Logo dọc – nền tối", "logo-stacked-dark.svg", C.ink, 220)}
${cell("Logo dọc – nền mận", "logo-stacked-on-plum.svg", C.plum, 220)}
${cell("Wordmark", "logo-wordmark.svg", "#fff", 90)}
${cell("Wordmark – nền tối", "logo-wordmark-dark.svg", C.ink, 90)}
${cell("Icon màu", "logo-icon.svg", "#fff", 120)}
${cell("Icon trên nền kem", "logo-icon-cream.svg", "#fff", 120)}
${cell("Icon 1 màu mận (in ấn, dập nổi)", "logo-icon-mono-plum.svg", "#fff", 120)}
${cell("Icon 1 màu trắng", "logo-icon-mono-white.svg", C.plum, 120)}
${cell("1 màu mận", "logo-primary-mono-plum.svg", "#fff")}
${cell("1 màu trắng", "logo-primary-mono-white.svg", C.ink)}
${cell("Avatar mạng xã hội (1:1)", "social-avatar.svg", "#fff", 160)}
${cell("Ảnh bìa / OG image 1200×630", "social-cover.svg", "#fff", 220)}
<figure style="background:#fff"><div class="sizes">
<div><img src="svg/favicon.svg" width="16" height="16"><br>16</div><div><img src="svg/favicon.svg" width="32" height="32"><br>32</div><div><img src="svg/favicon.svg" width="48" height="48"><br>48</div><div><img src="svg/favicon.svg" width="96" height="96"><br>96</div><div><img src="svg/logo-icon.svg" width="96" height="96"><br>icon 96</div></div>
<figcaption>Favicon (bản rút gọn cho cỡ nhỏ)<br><small>favicon.svg</small></figcaption></figure>
</div>
<div id="measure"><span id="m1" style="font-family:${SERIF};font-weight:700;font-size:100px;letter-spacing:-0.02em">Shelfie Club</span><span id="m2" style="font-family:${SANS};font-weight:600;font-size:100px;letter-spacing:0.22em">${TAGLINE}</span></div>
<script>document.fonts.ready.then(()=>{window.measured={word:document.getElementById('m1').getBoundingClientRect().width,tag:document.getElementById('m2').getBoundingClientRect().width}})</script>
</body></html>`;
fs.writeFileSync(p.join(ROOT, "preview.html"), sheet);
console.log("wrote", Object.keys(files).length + 2, "svgs + preview.html");
