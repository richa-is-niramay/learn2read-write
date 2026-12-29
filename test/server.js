// Local test server: the static app plus the /api functions, with storage kept in memory.
// Run: ADMIN_KEY=... node --import ./test/register.js test/server.js
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = new URL('..', import.meta.url).pathname;
const routes = { '/api/sync': '../api/sync.js', '/api/restore': '../api/restore.js', '/api/forget': '../api/forget.js', '/api/admin': '../api/admin.js', '/api/stats': '../api/stats.js', '/api/results': '../api/results.js' };
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.png': 'image/png' };
http.createServer((req, res) => handle(req, res).catch(() => { try { res.writeHead(500).end(); } catch {} })).listen(process.env.PORT || 8787, () => console.log('ready'));
async function handle(req, res) {
  const url = new URL(req.url, 'http://' + req.headers.host);
  if (routes[url.pathname]) {
    const mod = await import(routes[url.pathname]);
    const fn = mod[req.method];
    if (!fn) { res.writeHead(405).end(); return; }
    const chunks = []; for await (const c of req) chunks.push(c);
    const r = await fn(new Request(url, { method: req.method, headers: req.headers, body: req.method === 'GET' ? undefined : Buffer.concat(chunks) }));
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer())); return;
  }
  let p = normalize(decodeURIComponent(url.pathname)); if (p.endsWith('/')) p += 'index.html';
  if (p.includes('..')) { res.writeHead(400).end(); return; }
  try { const b = await readFile(join(root, p)); res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404).end(); }
}
