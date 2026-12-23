// Serves the static export (out/) locally, including the AI companions
// (index.md, index.json) that only `npm run build` generates; `next dev` cannot serve them.
// Usage: npm run preview            (build with the production gateway, then serve)
//        node scripts/preview.mjs    (serve the existing out/)   PORT=3001 by default
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('out');
const port = Number(process.env.PORT || 3001);
const types = { '.html': 'text/html; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

async function resolve(urlPath) {
  const p = path.join(root, decodeURIComponent(urlPath));
  if (!p.startsWith(root)) return null;
  for (const c of [p, path.join(p, 'index.html'), p + '.html']) {
    try { if ((await stat(c)).isFile()) return c; } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const urlPath = new URL(req.url, 'http://x').pathname;
  const file = await resolve(urlPath);
  if (!file) {
    const nf = await resolve('/404.html');
    res.writeHead(404, { 'content-type': types['.html'] });
    return res.end(nf ? await readFile(nf) : 'Not found');
  }
  if (file.endsWith('index.html') && !urlPath.endsWith('/') && !urlPath.endsWith('.html')) {
    res.writeHead(308, { location: urlPath + '/' });
    return res.end();
  }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(await readFile(file));
}).listen(port, () => console.log(`Static export: http://localhost:${port}/  (e.g. /strony-dla-salonow-kosmetycznych/index.md)`));
