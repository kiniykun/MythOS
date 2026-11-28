/* SoundCloud for the Music app, powered by soundcloud-scraper (vendored in ./vendor, MIT, Androz2091).
   GET /sc?q=lofi          -> [{url,title,artist,cover,dur}]   (search, tracks only)
   GET /sc/stream?u=<url>  -> audio (supports Range, so seeking works)
   The scraper's own packages (cheerio, m3u8stream, node-fetch) are loaded lazily: if they are not installed
   (run `npm install` inside server/), the rest of MythOS still works and Music shows a short hint. */
const https = require('https');

let SC = null, loadErr = '';
try { SC = require('./vendor/soundcloud-scraper'); } catch (e) { loadErr = e.message || String(e); }

let client = null, keyAt = 0;
async function getClient(force) {
  if (!SC) throw new Error('SoundCloud is not set up on this server yet. Run "npm install" in the server folder, then restart.');
  if (!client || force || Date.now() - keyAt > 6 * 3600e3) {   // SoundCloud's public key rotates, refresh it every few hours
    const key = await SC.keygen();
    if (!key) throw new Error('Could not get a SoundCloud key. SoundCloud may be blocking this server.');
    client = new SC.Client(key); keyAt = Date.now();
  }
  return client;
}

const cache = (ttl) => { const m = new Map(); return { get(k) { const v = m.get(k); if (v && Date.now() - v.t < ttl) return v.v; m.delete(k); }, set(k, v) { if (m.size > 300) m.delete(m.keys().next().value); m.set(k, { t: Date.now(), v }); return v; } }; };
const searchCache = cache(5 * 60e3), infoCache = cache(8 * 60e3), songCache = cache(4 * 60e3);

const okTrackUrl = u => { try { const x = new URL(u); const seg = x.pathname.split('/').filter(Boolean); return x.protocol === 'https:' && /^(www\.)?soundcloud\.com$/.test(x.hostname) && seg.length === 2 && !['sets', 'search', 'you', 'discover', 'stream', 'upload'].includes(seg[0]); } catch (e) { return false; } };

const hits = new Map();
function limited(req, kind, max) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(), now = Date.now(), k = kind + ip;
  const h = (hits.get(k) || []).filter(t => now - t < 60000); h.push(now); hits.set(k, h);
  if (hits.size > 5000) hits.clear();
  return h.length > max;
}
const json = (res, code, o) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(o)); };

async function info(url) {   // thumbnail + length + proper title for one track
  let v = infoCache.get(url); if (v) return v;
  try {
    const c = await getClient(), s = await c.getSongInfo(url);
    v = { title: s.title, artist: (s.author && (s.author.name || s.author.username)) || '', cover: s.thumbnail || '', dur: Math.round((s.duration || 0) / 1000), genre: s.genre || '' };
  } catch (e) { v = null; }
  return infoCache.set(url, v || {});
}

async function search(req, res) {
  if (limited(req, 'sq', +process.env.SC_RPM || 40)) return json(res, 429, { error: 'Slow down a little, then try again.' });
  const q = String(new URL(req.url, 'http://x').searchParams.get('q') || '').trim().slice(0, 100);
  if (!q) return json(res, 400, { error: 'Type something to search for.' });
  const hit = searchCache.get(q.toLowerCase()); if (hit) return json(res, 200, hit);
  try {
    let c = await getClient(), r;
    try { r = await c.search(q, 'track'); } catch (e) { c = await getClient(true); r = await c.search(q, 'track'); }
    const tracks = (r || []).filter(x => x.type === 'track' && okTrackUrl(x.url)).slice(0, 20);
    const det = await Promise.all(tracks.map((x, i) => i < 12 ? info(x.url) : Promise.resolve({})));   // details for the first 12 only, keeps it quick
    const out = tracks.map((x, i) => {
      const d = det[i] || {}, nice = s => String(s || '').replace(/-/g, ' ');
      return { url: x.url, title: d.title || x.name || nice(x.itemName), artist: d.artist || nice(x.artist), cover: d.cover || '', dur: d.dur || 0 };
    });
    return json(res, 200, searchCache.set(q.toLowerCase(), out));
  } catch (e) { return json(res, 502, { error: e.message || 'SoundCloud did not answer.' }); }
}

async function getSong(url, force) {
  let s = !force && songCache.get(url); if (s) return s;
  const c = await getClient(force);
  s = await c.getSongInfo(url);
  return songCache.set(url, s);
}

async function stream(req, res) {
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Range', 'Access-Control-Allow-Methods': 'GET,HEAD,OPTIONS' }); return res.end(); }
  const u = new URL(req.url, 'http://x').searchParams.get('u');
  if (!okTrackUrl(u)) return json(res, 400, { error: 'That is not a SoundCloud song link.' });
  if (!req.headers.range && limited(req, 'ss', +process.env.SC_STREAMS_PER_MIN || 30)) return json(res, 429, { error: 'Slow down a little, then try again.' });
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Expose-Headers': 'Content-Range, Accept-Ranges, Content-Length' };
  try {
    let song = await getSong(u), up;
    const range = req.headers.range ? { Range: req.headers.range } : {};
    const tryProg = async s => (s.streamURL || (s.streams && s.streams.progressive)) ? s.downloadProgressive({ headers: range }) : null;
    try { up = await tryProg(song); } catch (e) { up = null; }
    if (!up || up.statusCode >= 400) { if (up) up.destroy(); song = await getSong(u, true); try { up = await tryProg(song); } catch (e) { up = null; } }   // stale link or key: refresh once
    if (up && up.statusCode < 400) {
      const h = Object.assign({ 'Content-Type': up.headers['content-type'] || 'audio/mpeg', 'Accept-Ranges': up.headers['accept-ranges'] || 'bytes', 'Cache-Control': 'private, max-age=600' }, cors);
      ['content-length', 'content-range'].forEach(k => { if (up.headers[k]) h[k] = up.headers[k]; });
      res.writeHead(up.statusCode, h); if (req.method === 'HEAD') { up.destroy(); return res.end(); }
      res.on('close', () => up.destroy()); return up.pipe(res);
    }
    if (up) up.destroy();
    /* no direct file for this song: relay the HLS stream (plays, but cannot seek) */
    if (song.streams && song.streams.hls) {
      const hls = await song.downloadHLS();
      res.writeHead(200, Object.assign({ 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' }, cors));
      res.on('close', () => { try { hls.destroy(); } catch (e) {} });
      hls.on('error', () => res.end()); return hls.pipe(res);
    }
    return json(res, 404, { error: 'SoundCloud did not give a playable file for this song.' });
  } catch (e) { if (!res.headersSent) return json(res, 502, { error: e.message || 'SoundCloud did not answer.' }); res.end(); }
}

function handle(req, res, p) {
  if (p === '/sc/stream') return stream(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': '*' }); return res.end(); }
  return search(req, res);
}
module.exports = { handle, ready: () => !!SC, loadError: () => loadErr };
