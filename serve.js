// Tiny static server so you can open the wiki on your phone over Wi-Fi.
// Usage:  node serve.js   then open http://localhost:8765  (or http://<your-PC-IP>:8765 on your phone)
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const port = Number(process.env.PORT) || 8765;
const types = { ".webmanifest": "application/manifest+json", ".webp": "image/webp", ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".md": "text/plain" };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    // Older fragment-style index.html files get a document skeleton added; full pages are served as-is.
    if (file.endsWith("index.html") && !/^\s*<!doctype/i.test(String(data))) {
      data = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>' + data + "</body></html>";
    }
    res.writeHead(200, { "Content-Type": (types[path.extname(file)] || "application/octet-stream") + "; charset=utf-8" });
    res.end(data);
  });
}).listen(port, () => console.log("Rulebook Shelf on http://localhost:" + port));
