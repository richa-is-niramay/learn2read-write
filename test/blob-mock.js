// In-memory stand-in for @vercel/blob, for local tests only.
const store = globalThis.__blobs ||= new Map();
let n = 0;
export class BlobPreconditionFailedError extends Error {}
export async function put(pathname, body, o = {}) {
  const cur = store.get(pathname);
  if (o.ifMatch !== undefined && (!cur || cur.etag !== o.ifMatch)) throw new BlobPreconditionFailedError('precondition');
  if (cur && !o.allowOverwrite && o.ifMatch === undefined) throw new Error('blob already exists');
  const etag = 'e' + (++n);
  store.set(pathname, { body: String(body), etag, uploadedAt: new Date() });
  return { pathname, etag };
}
export async function get(pathname) {
  const b = store.get(pathname);
  if (!b) return null;
  return { statusCode: 200, stream: new Response(b.body).body, blob: { etag: b.etag } };
}
export async function del(p) { for (const x of [].concat(p)) store.delete(x); }
export async function list({ prefix }) {
  return { blobs: [...store.keys()].filter(k => k.startsWith(prefix)).map(pathname => ({ pathname, uploadedAt: store.get(pathname).uploadedAt })), hasMore: false };
}
