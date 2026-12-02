// Static server for the brand folder that also accepts PUT /png/<name>.png
// so export.html (run in a browser) can save rendered PNGs to disk.
const http = require("http"), fs = require("fs"), p = require("path");
const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".js": "text/javascript", ".css": "text/css" };
http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  if (q.method === "PUT" && /^\/png\/[\w.-]+\.png$/.test(u)) {
    const chunks = [];
    q.on("data", c => chunks.push(c));
    q.on("end", () => {
      fs.mkdirSync(p.join(root, "png"), { recursive: true });
      fs.writeFileSync(p.join(root, u), Buffer.concat(chunks));
      s.writeHead(200); s.end("ok");
    });
    return;
  }
  const f = p.join(root, u.endsWith("/") ? u + "index.html" : u);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end("404"); }
  s.writeHead(200, { "content-type": types[p.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(s);
}).listen(4173, () => console.log("ok"));
