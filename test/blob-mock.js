// In-memory stand-in for @vercel/blob, for local tests only.
const store = globalThis.__blobs ||= new Map();
let n = 0;
export class BlobPreconditionFailedError extends Error {}
export class BlobNotFoundError extends Error {}
export async function head(pathname) {
  const b = store.get(pathname);
  if (!b) throw new BlobNotFoundError('not found');
  return { pathname, etag: b.etag };
}
export async function put(pathname, body, o = {}) {
  const cur = store.get(pathname);
  if (o.ifMatch !== undefined && (!cur || cur.etag !== o.ifMatch)) throw new BlobPreconditionFailedError('precondition');
  if (cur && !o.allowOverwrite && o.ifMatch === undefined) throw new Error('blob already exists');
  const etag = 'e' + (++n);
  store.set(pathname, { body: String(body), etag, uploadedAt: new Date() });
  return { pathname, etag };
}
// Like the real store's CDN: a compressible answer (unless 'accept-encoding: identity' is sent) carries a weak ETag that
// differs from the stored one, so a conditional write with it fails. globalThis.__weakDiffers mimics a weak tag that
// does not match even after removing W/.
export async function get(pathname, o = {}) {
  const b = store.get(pathname);
  if (!b) return null;
  const identity = /identity/i.test(o.headers?.['accept-encoding'] || '');
  const etag = identity || b.body.length < 1024 ? b.etag : 'W/' + (globalThis.__weakDiffers ? 'z' + b.etag : b.etag);
  return { statusCode: 200, stream: new Response(b.body).body, blob: { etag } };
}
export async function del(p) { for (const x of [].concat(p)) store.delete(x); }
export async function list({ prefix }) {
  return { blobs: [...store.keys()].filter(k => k.startsWith(prefix)).map(pathname => ({ pathname, uploadedAt: store.get(pathname).uploadedAt })), hasMore: false };
}
