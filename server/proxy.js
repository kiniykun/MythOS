// Drift web proxy: no dependencies. Fetches a page on the server, strips frame-blocking headers,
// rewrites links so everything keeps flowing through /px, and patches fetch/XHR/forms in the page.
// Works for most normal sites. Heavy single-page apps (Google, YouTube, logins) may still fail.
const http = require('http'), https = require('https'), dns = require('dns'), net = require('net'), zlib = require('zlib'), crypto = require('crypto');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const MAX_BODY = 40 * 1024 * 1024, MAX_REQ = 5 * 1024 * 1024;

function isPrivate(ip) {
  ip = String(ip || '').replace(/^\[|\]$/g, '').split('%')[0];
  if (net.isIPv4(ip)) {
    const [a, b, c] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) || (a === 192 && b === 0 && c === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
  }
  const s = ip.toLowerCase();
  if (s.startsWith('::ffff:')) {                       // IPv4-mapped: dotted (::ffff:127.0.0.1) or hex (::ffff:7f00:1)
    const t = s.slice(7);
    if (net.isIPv4(t)) return isPrivate(t);
    const m = /^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(t);
    if (m) { const x = parseInt(m[1], 16), y = parseInt(m[2], 16); return isPrivate([x >> 8, x & 255, y >> 8, y & 255].join('.')); }
    return true;
  }
  return s === '::1' || s === '::' || s.startsWith('fc') || s.startsWith('fd') || s.startsWith('fe8') || s.startsWith('fe9') || s.startsWith('fea') || s.startsWith('feb') || s.startsWith('64:ff9b:');
}
// Node never calls `lookup` for IP-literal hosts (127.0.0.1, 2130706433, [::1] ...), so those must be checked up front.
// (new URL() already turns decimal/octal/hex IPv4 spellings into dotted form.)
function blockedUrl(u) {
  if (process.env.PX_ALLOW_PRIVATE) return false;
  try {
    const h = (u instanceof URL ? u : new URL(u)).hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(h)) return isPrivate(h);
    return h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.internal') || h.endsWith('.local');
  } catch (e) { return true; }
}
// refuse to connect to private / local addresses (so the proxy can't be used to reach your own network)
function safeLookup(host, opts, cb) {
  dns.lookup(host, opts, (err, addr, fam) => {
    if (err) return cb(err);
    const list = Array.isArray(addr) ? addr : [{ address: addr, family: fam }];
    if (!process.env.PX_ALLOW_PRIVATE && list.some(x => isPrivate(x.address))) return cb(new Error('blocked address'));
    cb(null, addr, fam);
  });
}

const PX = u => '/px?u=' + encodeURIComponent(u);
function abs(u, base) {
  try {
    u = String(u).trim().replace(/&amp;/g, '&');
    if (!u || /^(data:|blob:|javascript:|mailto:|tel:|about:|#)/i.test(u)) return null;
    return new URL(u, base).href;
  } catch (e) { return null; }
}
function rwUrl(u, base) { const a = abs(u, base); return a && /^https?:/i.test(a) ? PX(a) : u; }
function rwCss(css, base) {
  return css
    .replace(/url\(\s*(["']?)(.*?)\1\s*\)/gi, (m, q, v) => 'url(' + q + rwUrl(v, base) + q + ')')
    .replace(/@import\s+(["'])(.*?)\1/gi, (m, q, v) => '@import ' + q + rwUrl(v, base) + q);
}

// runs inside every proxied page
const CLIENT = `(function(){var B=window.__PXB;
function A(u){try{u=String(u);if(/^(data:|blob:|javascript:|about:|mailto:|tel:|#)/i.test(u)||u.indexOf('/px?u=')===0)return u;return '/px?u='+encodeURIComponent(new URL(u,B).href)}catch(e){return u}}
function real(u){try{u=String(u);if(u.indexOf('/px?u=')===0)return decodeURIComponent(u.slice(6));return new URL(u,B).href}catch(e){return u}}
var f=window.fetch;if(f)window.fetch=function(i,o){try{if(typeof i==='string'||i instanceof URL)i=A(i);else if(i&&i.url)i=new Request(A(i.url),i)}catch(e){}return f.call(this,i,o)};
var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){arguments[1]=A(u);return xo.apply(this,arguments)};
var wo=window.open;window.open=function(u,n,g){return wo.call(window,u?A(u):u,'_self',g)};
var sa=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(/^(src|href|action|poster)$/i.test(k)&&typeof v==='string')v=A(v);return sa.call(this,k,v)};
[[HTMLImageElement,'src'],[HTMLScriptElement,'src'],[HTMLIFrameElement,'src'],[HTMLLinkElement,'href'],[HTMLAnchorElement,'href'],[HTMLSourceElement,'src'],[HTMLMediaElement,'src'],[HTMLFormElement,'action']].forEach(function(p){try{var d=Object.getOwnPropertyDescriptor(p[0].prototype,p[1]);if(d&&d.set)Object.defineProperty(p[0].prototype,p[1],{get:d.get,set:function(v){d.set.call(this,typeof v==='string'?A(v):v)},configurable:true})}catch(e){}});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.target&&a.target!=='_self')a.target='_self'},true);
document.addEventListener('submit',function(e){var fm=e.target;if(!fm||fm.tagName!=='FORM')return;if((fm.method||'get').toLowerCase()!=='get')return;e.preventDefault();
 var u=new URL(real(fm.getAttribute('action')||B));var sp=new URLSearchParams();new FormData(fm).forEach(function(v,k){if(typeof v==='string')sp.append(k,v)});u.search=sp.toString();location.href=A(u.href)},true);
function tell(){try{parent.postMessage({drift:1,url:B,title:document.title},'*')}catch(e){}}
tell();document.addEventListener('DOMContentLoaded',tell);window.addEventListener('load',tell);
})();`;

function rwHtml(html, base) {
  html = html.replace(/(\s(?:href|src|action|poster|data-src|data-href)\s*=\s*)(["'])([\s\S]*?)\2/gi, (m, a, q, v) => a + q + rwUrl(v, base) + q);
  html = html.replace(/(\ssrcset\s*=\s*)(["'])([\s\S]*?)\2/gi, (m, a, q, v) =>
    a + q + v.split(',').map(s => { const t = s.trim().split(/\s+/); if (t[0]) t[0] = rwUrl(t[0], base); return t.join(' '); }).join(', ') + q);
  html = html.replace(/\s(integrity|nonce|crossorigin)\s*=\s*("[^"]*"|'[^']*')/gi, '');
  html = html.replace(/<meta[^>]+http-equiv\s*=\s*["']?refresh[^>]*>/gi, '');
  html = html.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (m, a, c) => '<style' + a + '>' + rwCss(c, base) + '</style>');
  html = html.replace(/(\sstyle\s*=\s*)(["'])([\s\S]*?)\2/gi, (m, a, q, v) => a + q + rwCss(v, base) + q);
  const inj = '<script>window.__PXB=' + JSON.stringify(base).replace(/</g, '\\u003c') + ';' + CLIENT + '</script>';
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + inj) : inj + html;
}

function decode(buf, enc) {
  enc = (enc || '').toLowerCase();
  try {
    if (enc === 'gzip' || enc === 'x-gzip') return zlib.gunzipSync(buf);
    if (enc === 'br') return zlib.brotliDecompressSync(buf);
    if (enc === 'deflate') return zlib.inflateSync(buf);
  } catch (e) { /* fall through */ }
  return buf;
}

function fail(res, code, msg) {
  if (res.headersSent) return res.end();
  res.writeHead(code, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><meta charset="utf-8"><body style="font:15px system-ui;padding:40px;color:#333"><h2>Can’t open this page</h2><p>' + String(msg).replace(/</g, '&lt;') + '</p>');
}

function handle(req, res) {
  let target;
  try {
    const q = new URL(req.url, 'http://x');
    target = new URL(q.searchParams.get('u') || '');
    if (!/^https?:$/.test(target.protocol)) throw 0;
  } catch (e) { return fail(res, 400, 'That address isn’t valid.'); }
  if (blockedUrl(target)) return fail(res, 502, 'That address isn’t allowed.');

  // only pages served by this same site may use the proxy (keeps it from being an open proxy for everyone)
  const ref = req.headers.referer || '';
  let okRef = false; try { okRef = new URL(ref).host === req.headers.host; } catch (e) {}
  if (!okRef) return fail(res, 403, 'Open this through the Drift browser.');

  const chunks = []; let size = 0, dead = false;
  req.on('data', c => { size += c.length; if (size > MAX_REQ) { dead = true; req.destroy(); } else chunks.push(c); });
  req.on('end', () => { if (!dead) go(Buffer.concat(chunks)); });

  function go(body) {
    const h = {
      'user-agent': UA, accept: req.headers.accept || '*/*', 'accept-language': req.headers['accept-language'] || 'en-US,en;q=0.9',
      'accept-encoding': 'gzip, deflate, br', referer: target.origin + '/'
    };
    if (req.headers.range) h.range = req.headers.range;
    if (req.headers['content-type'] && body.length) h['content-type'] = req.headers['content-type'];
    if (body.length) h['content-length'] = body.length;
    const lib = target.protocol === 'https:' ? https : http;
    const up = lib.request(target, { method: req.method, headers: h, lookup: safeLookup, timeout: 20000 }, r => {
      const out = {};
      for (const k of Object.keys(r.headers)) {
        const l = k.toLowerCase();
        if (['x-frame-options', 'content-security-policy', 'content-security-policy-report-only', 'set-cookie', 'strict-transport-security',
          'content-encoding', 'content-length', 'transfer-encoding', 'connection', 'alt-svc', 'report-to', 'nel', 'cross-origin-opener-policy',
          'cross-origin-embedder-policy', 'cross-origin-resource-policy', 'permissions-policy'].includes(l)) continue;
        out[l] = r.headers[k];
      }
      out['access-control-allow-origin'] = '*';
      if (r.headers.location) { const a = abs(r.headers.location, target.href); if (a) out.location = PX(a); }
      const ct = String(r.headers['content-type'] || '').toLowerCase();
      const isHtml = ct.includes('text/html'), isCss = ct.includes('text/css');
      if (!isHtml && !isCss) {
        if (r.headers['content-encoding']) out['content-encoding'] = r.headers['content-encoding'];
        if (r.headers['content-length']) out['content-length'] = r.headers['content-length'];
        res.writeHead(r.statusCode, out); return r.pipe(res);
      }
      const parts = []; let n = 0;
      r.on('data', c => { n += c.length; if (n > MAX_BODY) { r.destroy(); } else parts.push(c); });
      r.on('end', () => {
        let txt = decode(Buffer.concat(parts), r.headers['content-encoding']).toString('utf8');
        txt = isHtml ? rwHtml(txt, target.href) : rwCss(txt, target.href);
        out['content-type'] = (isHtml ? 'text/html' : 'text/css') + '; charset=utf-8';
        res.writeHead(r.statusCode, out); res.end(txt);
      });
      r.on('error', () => res.end());
    });
    up.on('timeout', () => up.destroy(new Error('The site took too long to answer.')));
    up.on('error', e => fail(res, 502, e.message === 'blocked address' ? 'That address isn’t allowed.' : 'Couldn’t reach ' + target.host + '. ' + (e.message || '')));
    if (body.length) up.write(body);
    up.end();
  }
}


/* ---- Scramjet transport relay (/sjt) ----
   Scramjet runs in the browser and rewrites pages there; it only needs something to make the real network requests.
   The browser POSTs  [4-byte length][JSON {u,m,h:[[name,value]]}][request body]  and gets back
   [4-byte length][JSON {s,t,h:[[name,value]]}][response body, already decompressed]. Redirects are NOT followed here (Scramjet does that). */
/* Who may use /sjt and /sjws from a browser: this server's own address, plus any site listed in SJ_ORIGINS
   (comma separated, like https://my-site.com,https://my-clone.pages.dev). Anything else is refused, so nobody else can borrow your relay. */
function sjOrigin(req) {
  let o = '';
  try { o = new URL(req.headers.origin || req.headers.referer || '').origin.toLowerCase(); } catch (e) { return ''; }
  let same = false;
  try { same = new URL(o).host.toLowerCase() === String(req.headers.host || '').toLowerCase(); } catch (e) {}
  if (same) return o;
  const ok = String(process.env.SJ_ORIGINS || '').split(',').map(x => x.trim().replace(/\/+$/, '').toLowerCase()).filter(Boolean);
  return ok.indexOf(o) > -1 ? o : '';
}
const SJ_DROP = new Set(['host', 'connection', 'content-length', 'accept-encoding', 'transfer-encoding', 'keep-alive', 'upgrade', 'te', 'proxy-connection']);
function sjt(req, res) {
  const org = sjOrigin(req);
  const cors = org ? { 'Access-Control-Allow-Origin': org, 'Vary': 'Origin' } : { 'Vary': 'Origin' };
  const fail = (c, m) => { if (res.headersSent) return res.end(); res.writeHead(c, Object.assign({ 'Content-Type': 'text/plain' }, cors)); res.end(m); };
  if (req.method === 'OPTIONS' && org) { res.writeHead(204, Object.assign({ 'Access-Control-Allow-Methods': 'POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' }, cors)); return res.end(); }
  if (req.method !== 'POST') return fail(405, 'POST only');
  if (!org) { if (!res.headersSent) { res.writeHead(403, { 'Content-Type': 'text/plain', 'Access-Control-Allow-Origin': '*', 'Vary': 'Origin' }); res.end('This site is not allowed to use this server. Add its address to SJ_ORIGINS on the server.'); } return; }
  const chunks = []; let size = 0, dead = false;
  req.on('data', c => { size += c.length; if (size > MAX_REQ) { dead = true; req.destroy(); } else chunks.push(c); });
  req.on('end', () => {
    if (dead) return;
    let meta, body;
    try {
      const all = Buffer.concat(chunks), n = all.readUInt32BE(0);
      meta = JSON.parse(all.subarray(4, 4 + n).toString('utf8')); body = all.subarray(4 + n);
      var target = new URL(meta.u); if (!/^https?:$/.test(target.protocol)) throw 0;
    } catch (e) { return fail(400, 'Bad request'); }
    if (blockedUrl(target)) return fail(502, 'That address isn’t allowed.');
    const method = String(meta.m || 'GET').toUpperCase();
    const h = { 'accept-encoding': 'gzip, deflate, br' };
    for (const [k, v] of (meta.h || [])) { const l = String(k).toLowerCase(); if (!SJ_DROP.has(l)) h[l] = h[l] ? h[l] + ', ' + v : String(v); }
    if (!h['user-agent']) h['user-agent'] = UA;
    delete h['sec-fetch-site']; delete h['sec-fetch-mode']; delete h['sec-fetch-dest'];
    if (body.length) h['content-length'] = body.length;
    const lib = target.protocol === 'https:' ? https : http;
    const up = lib.request(target, { method, headers: h, lookup: safeLookup, timeout: 25000 }, r => {
      const pairs = [], enc = String(r.headers['content-encoding'] || '').toLowerCase();
      for (let i = 0; i < r.rawHeaders.length; i += 2) {
        const l = r.rawHeaders[i].toLowerCase();
        if (l === 'content-encoding' || l === 'content-length' || l === 'transfer-encoding' || l === 'connection' || l === 'keep-alive') continue;
        pairs.push([r.rawHeaders[i], r.rawHeaders[i + 1]]);
      }
      const head = Buffer.from(JSON.stringify({ s: r.statusCode, t: r.statusMessage || '', h: pairs })), len = Buffer.alloc(4); len.writeUInt32BE(head.length);
      res.writeHead(200, Object.assign({ 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, cors));
      res.write(Buffer.concat([len, head]));
      let out = r;
      try {
        if (enc === 'gzip' || enc === 'x-gzip') out = r.pipe(zlib.createGunzip());
        else if (enc === 'br') out = r.pipe(zlib.createBrotliDecompress());
        else if (enc === 'deflate') out = r.pipe(zlib.createInflate());
      } catch (e) {}
      r.on('error', () => res.end());
      out.on('error', () => res.end());
      out.pipe(res);
    });
    up.on('timeout', () => up.destroy(new Error('The site took too long to answer.')));
    up.on('error', e => fail(502, e.message === 'blocked address' ? 'That address isn’t allowed.' : 'Couldn’t reach ' + target.host + '. ' + (e.message || '')));
    res.on('close', () => up.destroy());
    if (body.length) up.write(body);
    up.end();
  });
}


/* ---- WebSocket relay (/sjws) ----
   Scramjet makes the page's WebSocket in the browser, then asks its transport to connect. The browser opens ws(s)://this-server/sjws?u=<real ws url>&h=<base64url JSON [[name,value]]>
   (only User-Agent, Origin and Cookie are used). We open the real socket and, once both handshakes are done, copy bytes both ways without touching the frames:
   frames from the browser are masked and frames from the site are not, which is exactly what each side expects, so no re-framing is needed.
   permessage-deflate is never offered upstream, so every frame stays plain. */
let wsOpen = 0;
function sjws(req, socket, head) {
  const bad = (code, msg) => { try { socket.end('HTTP/1.1 ' + code + ' ' + msg + '\r\nConnection: close\r\nContent-Length: 0\r\n\r\n'); } catch (e) { socket.destroy(); } };
  socket.on('error', () => {});
  if (!sjOrigin({ headers: { origin: req.headers.origin || '', host: req.headers.host } })) return bad(403, 'Forbidden');
  const key = String(req.headers['sec-websocket-key'] || '');
  if (String(req.headers.upgrade || '').toLowerCase() !== 'websocket' || !key) return bad(400, 'Bad Request');
  let target, extra = [];
  try {
    const q = new URL(req.url, 'http://x').searchParams;
    target = new URL(q.get('u') || '');
    if (!/^(wss?|https?):$/.test(target.protocol)) throw 0;
    try { const j = JSON.parse(Buffer.from(String(q.get('h') || 'W10').replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')); if (Array.isArray(j)) extra = j; } catch (e) {}
  } catch (e) { return bad(400, 'Bad Request'); }
  const secure = /^(wss|https):$/.test(target.protocol), plain = new URL(target.href.replace(/^wss?:/i, m => m.toLowerCase() === 'wss:' ? 'https:' : 'http:'));
  if (blockedUrl(plain)) return bad(502, 'Bad Gateway');
  if (wsOpen >= 300) return bad(503, 'Service Unavailable');
  const h = { Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Version': '13', 'Sec-WebSocket-Key': crypto.randomBytes(16).toString('base64'), 'User-Agent': UA, Origin: plain.origin };
  for (const [k, v] of extra) {
    const l = String(k).toLowerCase(), val = String(v).replace(/[\r\n]/g, '').slice(0, 8000);
    if (l === 'user-agent') h['User-Agent'] = val; else if (l === 'origin') h.Origin = val; else if (l === 'cookie' && val) h.Cookie = val;
  }
  if (req.headers['sec-websocket-protocol']) h['Sec-WebSocket-Protocol'] = String(req.headers['sec-websocket-protocol']).replace(/[\r\n]/g, '');
  wsOpen++; let counted = true;
  const release = () => { if (counted) { counted = false; wsOpen--; } };
  socket.on('close', release);
  const up = (secure ? https : http).request(plain, { headers: h, lookup: safeLookup, timeout: 20000 });
  socket.on('close', () => up.destroy());
  up.on('upgrade', (ures, usock, uhead) => {
    up.setTimeout(0); usock.setTimeout(0); socket.setTimeout(0); usock.setNoDelay(true); socket.setNoDelay(true);
    usock.on('error', () => socket.destroy()); usock.on('close', () => socket.destroy());
    const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    let out = 'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n';
    const sp = ures.headers['sec-websocket-protocol']; if (sp) out += 'Sec-WebSocket-Protocol: ' + String(sp).replace(/[\r\n]/g, '') + '\r\n';
    socket.write(out + '\r\n');
    if (uhead && uhead.length) socket.write(uhead);
    if (head && head.length) usock.write(head);
    usock.pipe(socket); socket.pipe(usock);
    socket.on('close', () => usock.destroy());
  });
  up.on('response', r => { r.resume(); bad(502, 'Bad Gateway'); });   // the site refused to switch protocols
  up.on('timeout', () => up.destroy(new Error('timeout')));
  up.on('error', () => bad(502, 'Bad Gateway'));
  up.end();
}

// /fc?u=<url>  tells the Xbox app whether a game's page may be shown inside another page.
function frameCheck(req, res) {
  let u; try { u = new URL(new URL(req.url, 'http://x').searchParams.get('u')); if (!/^https?:$/.test(u.protocol)) throw 0; } catch (e) { res.writeHead(400, { 'Content-Type': 'application/json' }); return res.end('{"embed":true}'); }
  let left = 4, done = false;
  const out = o => { if (done) return; done = true; res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
  const hop = target => {
    if (!/^https?:$/.test(target.protocol) || blockedUrl(target)) return out({ embed: true });
    const lib = target.protocol === 'https:' ? https : http;
    const r = lib.request(target, { method: 'GET', lookup: safeLookup, timeout: 5000, headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } }, resp => {
      const h = resp.headers; resp.destroy();
      if (h.location && resp.statusCode >= 300 && resp.statusCode < 400 && left-- > 0) { try { return hop(new URL(h.location, target)); } catch (e) {} }
      const xfo = String(h['x-frame-options'] || '').toLowerCase(), csp = String(h['content-security-policy'] || '').toLowerCase();
      const m = /frame-ancestors([^;]*)/.exec(csp);
      let blocked = /deny|sameorigin/.test(xfo);
      if (m && !/\*/.test(m[1]) ) blocked = true;
      out({ embed: !blocked });
    });
    r.on('timeout', () => r.destroy()); r.on('error', () => out({ embed: true }));
    r.end();
  };
  hop(u);
}

/* Jamendo lookups for the Music app, in case the browser can't reach api.jamendo.com directly */
function jamendo(req, res) {
  let u; try { u = new URL(new URL(req.url, 'http://x').searchParams.get('u')); } catch (e) { res.writeHead(400); return res.end('{}'); }
  if (u.protocol !== 'https:' || u.hostname !== 'api.jamendo.com' || !u.pathname.startsWith('/v3.0/')) { res.writeHead(400); return res.end('{}'); }
  https.get(u, { headers: { 'User-Agent': 'MythOS' }, timeout: 9000 }, r => {
    res.writeHead(r.statusCode || 502, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); r.pipe(res);
  }).on('error', () => { res.writeHead(502); res.end('{}'); }).on('timeout', function () { this.destroy(); });
}

/* Deezer lookups for the Music app (artist photos, covers, top songs). Deezer sends no CORS headers, so the server asks on the browser's behalf. */
const _dz = new Map();
function deezer(req, res) {
  let u; try { u = new URL(new URL(req.url, 'http://x').searchParams.get('u')); } catch (e) { res.writeHead(400); return res.end('{}'); }
  if (u.protocol !== 'https:' || u.hostname !== 'api.deezer.com') { res.writeHead(400); return res.end('{}'); }
  const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, max-age=600' };
  const hit = _dz.get(u.href); if (hit && hit.t > Date.now()) { res.writeHead(200, H); return res.end(hit.b); }
  https.get(u, { headers: { 'User-Agent': 'MythOS' }, timeout: 9000 }, r => {
    const c = []; let n = 0;
    r.on('data', d => { n += d.length; if (n > 2e6) return r.destroy(); c.push(d); });
    r.on('end', () => { const b = Buffer.concat(c); if (r.statusCode === 200) { if (_dz.size > 400) _dz.delete(_dz.keys().next().value); _dz.set(u.href, { t: Date.now() + 36e5, b }); } res.writeHead(r.statusCode || 502, H); res.end(b); });
    r.on('error', () => { if (!res.headersSent) res.writeHead(502); res.end('{}'); });
  }).on('error', () => { res.writeHead(502); res.end('{}'); }).on('timeout', function () { this.destroy(); });
}

/* Assistant relay: the AI key lives only in the server's environment (AI_KEY, AI_BASE, AI_MODEL) and is never sent to the browser */
const _aiHits = new Map();
function ai(req, res) {
  /* only MythOS itself (this server's own address, plus anything listed in AI_ORIGINS) may use the Assistant from a browser */
  const origin = req.headers.origin || '', host = req.headers.host || '';
  const okOrigins = String(process.env.AI_ORIGINS || '').split(',').map(x => x.trim().replace(/\/+$/, '')).filter(Boolean);
  const sameHost = origin.replace(/^https?:\/\//, '') === host;
  const allowed = !origin || sameHost || okOrigins.indexOf(origin) > -1;
  const cors = allowed && origin ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST,OPTIONS' } : { 'Vary': 'Origin' };
  const fail = (c, m) => { res.writeHead(c, Object.assign({ 'Content-Type': 'application/json' }, cors)); res.end(JSON.stringify({ error: { message: m } })); };
  if (!allowed) return fail(403, 'This site is not allowed to use the Assistant.');
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (req.method !== 'POST') return fail(405, 'Use POST.');
  const orKey = process.env.OPENROUTER_API_KEY, key = process.env.AI_KEY || orKey, base = (process.env.AI_BASE || (orKey && !process.env.AI_KEY ? 'https://openrouter.ai/api/v1' : 'https://api.openai.com/v1')).replace(/\/+$/, '');
  if (!key) return fail(503, 'The Assistant is not switched on for this server yet.');
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(), now = Date.now();
  const hits = (_aiHits.get(ip) || []).filter(t => now - t < 60000); hits.push(now); _aiHits.set(ip, hits);
  if (hits.length > (+process.env.AI_RPM || 20)) return fail(429, 'Slow down a little, then try again.');
  let body = '', big = false;
  req.on('data', c => { body += c; if (body.length > 300000) { big = true; req.destroy(); } });
  req.on('end', () => {
    if (big) return;
    let j; try { j = JSON.parse(body); } catch (e) { return fail(400, 'Bad request.'); }
    const msgs = (Array.isArray(j.messages) ? j.messages : []).slice(-40).map(m => ({ role: m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user', content: String(m.content || '').slice(0, 20000) }));
    const out = JSON.stringify({ model: process.env.AI_MODEL || (orKey && !process.env.AI_KEY ? 'anthropic/claude-sonnet-4.6' : 'gpt-4o-mini'), max_tokens: 4096, stream: true, messages: msgs });
    const u = new URL(base + '/chat/completions'), lib = u.protocol === 'http:' ? require('http') : require('https');
    const up = lib.request(u, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key, 'Content-Length': Buffer.byteLength(out) } }, r => {
      res.writeHead(r.statusCode, Object.assign({ 'Content-Type': r.headers['content-type'] || 'text/event-stream', 'Cache-Control': 'no-cache' }, cors)); r.pipe(res);
    });
    up.on('error', () => fail(502, 'Could not reach the AI service.'));
    res.on('close', () => up.destroy());
    up.end(out);
  });
}


/* Extra lyrics sources for Music (NetEase and QQ Music). Browsers can't call these directly, so the server does it.
   Returns candidate songs with their lyrics; the Music app checks title, artist and length before using one. */
const _lyC = new Map();
async function lget(url, headers) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 7000);
  try { const r = await fetch(url, { headers: Object.assign({ 'User-Agent': 'Mozilla/5.0 (MythOS)' }, headers || {}), signal: c.signal }); return await r.text(); }
  finally { clearTimeout(t); }
}
const jp = t => { try { return JSON.parse(t); } catch (e) { return null; } };
async function lyNetease(q) {
  const H = { Referer: 'https://music.163.com/' };
  const s = jp(await lget('https://music.163.com/api/search/get/web?csrf_token=&hlpretag=&hlposttag=&type=1&offset=0&total=true&limit=5&s=' + encodeURIComponent(q), H));
  const songs = (s && s.result && s.result.songs || []).slice(0, 4);
  const out = await Promise.all(songs.map(async x => {
    const l = jp(await lget('https://music.163.com/api/song/lyric?lv=1&kv=1&tv=-1&id=' + x.id, H));
    const lrc = l && l.lrc && l.lrc.lyric || ''; if (!lrc || lrc.length < 30) return null;
    const ar = (x.artists || x.ar || []).map(a => a.name).join(', ');
    return { trackName: x.name, artistName: ar, duration: Math.round((x.duration || x.dt || 0) / 1000) || 0, syncedLyrics: /\[\d+:\d+/.test(lrc) ? lrc : '', plainLyrics: /\[\d+:\d+/.test(lrc) ? '' : lrc, srcName: 'NetEase Cloud Music' };
  }));
  return out.filter(Boolean);
}
async function lyQQ(q) {
  const H = { Referer: 'https://y.qq.com/' };
  const s = jp(await lget('https://c.y.qq.com/soso/fcgi-bin/client_search_cp?format=json&n=5&p=1&cr=1&new_json=1&w=' + encodeURIComponent(q), H));
  const songs = (s && s.data && s.data.song && s.data.song.list || []).slice(0, 4);
  const out = await Promise.all(songs.map(async x => {
    const mid = x.songmid || x.mid; if (!mid) return null;
    const l = jp(await lget('https://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg?g_tk=5381&format=json&nobase64=1&songmid=' + mid, H));
    let lrc = l && l.lyric || ''; lrc = lrc.replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&apos;/g, "'").replace(/&amp;/g, '&');
    if (!lrc || lrc.length < 30) return null;
    const ar = (x.singer || []).map(a => a.name).join(', ');
    return { trackName: x.songname || x.name || x.title, artistName: ar, duration: x.interval || 0, syncedLyrics: /\[\d+:\d+/.test(lrc) ? lrc : '', plainLyrics: /\[\d+:\d+/.test(lrc) ? '' : lrc, srcName: 'QQ Music' };
  }));
  return out.filter(Boolean);
}
async function lyrics(req, res) {
  const origin = req.headers.origin || '', host = req.headers.host || '';
  const okO = String(process.env.AI_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
  const allowed = !origin || origin.replace(/^https?:\/\//, '') === host || okO.indexOf(origin) > -1;
  const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (allowed && origin) { H['Access-Control-Allow-Origin'] = origin; H['Vary'] = 'Origin'; }
  const done = (c, o) => { res.writeHead(c, H); res.end(JSON.stringify(o)); };
  if (!allowed) return done(403, { error: 'Not allowed.' });
  const sp = new URL(req.url, 'http://x').searchParams, title = (sp.get('title') || '').slice(0, 120), artist = (sp.get('artist') || '').slice(0, 120);
  if (!title) return done(400, { results: [] });
  const q = (artist + ' ' + title).trim(), ck = q.toLowerCase(), hit = _lyC.get(ck);
  if (hit && Date.now() - hit.t < 36e5) return done(200, { results: hit.r });
  const got = await Promise.all([lyNetease(q).catch(() => []), lyQQ(q).catch(() => [])]);
  const results = [].concat(got[0], got[1]);
  if (_lyC.size > 500) _lyC.clear(); _lyC.set(ck, { t: Date.now(), r: results });
  done(200, { results });
}


// /fav?h=<hostname>  returns the site's real icon (fetched here, so it works even where the visitor's network blocks icon services)
const FAVMEM = new Map();
function getImg(u, hop, cb) {
  let target; try { target = new URL(u); } catch (e) { return cb(null); }
  if (!/^https?:$/.test(target.protocol) || blockedUrl(target)) return cb(null);
  const lib = target.protocol === 'https:' ? https : http;
  const req = lib.get(target, { lookup: safeLookup, timeout: 6000, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DriftIcons/1.0)', Accept: 'image/avif,image/webp,image/png,image/svg+xml,image/*,*/*;q=0.8' } }, r => {
    if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location && hop < 3) { r.resume(); return getImg(new URL(r.headers.location, target).href, hop + 1, cb); }
    const ct = String(r.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    if (r.statusCode !== 200 || !(/^image\//.test(ct) || ct === 'application/octet-stream')) { r.resume(); return cb(null); }
    const parts = []; let n = 0;
    r.on('data', d => { n += d.length; if (n > 200000) { req.destroy(); return cb(null, 'big'); } parts.push(d); });
    r.on('end', () => { const b = Buffer.concat(parts); cb(b.length > 60 ? { type: ct === 'application/octet-stream' ? 'image/x-icon' : ct, body: b } : null); });
    r.on('error', () => cb(null));
  });
  req.on('error', () => cb(null)); req.on('timeout', () => req.destroy());
}
function favicon(req, res) {
  let h = ''; try { h = (new URL(req.url, 'http://x').searchParams.get('h') || '').toLowerCase().replace(/^www\./, ''); } catch (e) {}
  if (!/^[a-z0-9]([a-z0-9.-]{0,251}[a-z0-9])?$/.test(h) || h.indexOf('.') < 0 || net.isIP(h)) { res.writeHead(400); return res.end(); }
  const send = o => {
    if (!o) { res.writeHead(404, { 'Cache-Control': 'public, max-age=600', 'Access-Control-Allow-Origin': '*' }); return res.end(); }
    res.writeHead(200, { 'Content-Type': o.type, 'Content-Length': o.body.length, 'Cache-Control': 'public, max-age=604800', 'X-Content-Type-Options': 'nosniff', 'Access-Control-Allow-Origin': '*' }); res.end(o.body);
  };
  const hit = FAVMEM.get(h); if (hit && hit.t > Date.now()) return send(hit.o);
  const c = ['https://' + h + '/favicon.ico', 'https://icons.duckduckgo.com/ip3/' + h + '.ico', 'https://www.google.com/s2/favicons?sz=128&domain=' + encodeURIComponent(h)];
  (function next(i) {
    if (i >= c.length) { FAVMEM.set(h, { t: Date.now() + 600000, o: null }); return send(null); }
    getImg(c[i], 0, o => { if (o && o !== 'big') { if (FAVMEM.size > 500) FAVMEM.clear(); FAVMEM.set(h, { t: Date.now() + 86400000, o }); return send(o); } next(i + 1); });
  })(0);
}

/* Chrome Web Store: hands Drift the real .crx of an extension by its 32-letter ID (Drift unpacks and runs it in the browser). */
const CRX_HOSTS = /(^|\.)(google\.com|googleusercontent\.com|gvt1\.com|gvt2\.com|googleapis\.com)$/;
function crx(req, res) {
  const fail = (code, msg) => { if (!res.headersSent) { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(msg); } };
  let id = ''; try { id = (new URL(req.url, 'http://x').searchParams.get('id') || '').toLowerCase(); } catch (e) {}
  if (!/^[a-p]{32}$/.test(id)) return fail(400, 'That isn’t a valid Chrome Web Store extension ID.');
  const first = 'https://clients2.google.com/service/update2/crx?response=redirect&os=win&arch=x64&os_arch=x86_64&nacl_arch=x86-64&prod=chromecrx&prodchannel=stable&prodversion=130.0.6723.92&lang=en-US&acceptformat=crx3&x=' + encodeURIComponent('id=' + id + '&installsource=ondemand&uc');
  (function get(u, hop) {
    let t; try { t = new URL(u); } catch (e) { return fail(502, 'The Chrome Web Store sent a bad address.'); }
    if (t.protocol !== 'https:' || !CRX_HOSTS.test(t.hostname) || hop > 5) return fail(502, 'The Chrome Web Store sent an address that isn’t allowed.');
    const up = https.get(t, { headers: { 'User-Agent': UA, 'Accept': '*/*' }, timeout: 20000 }, r => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return get(new URL(r.headers.location, t).href, hop + 1); }
      if (r.statusCode === 204 || r.statusCode === 404) { r.resume(); return fail(404, 'The Chrome Web Store has no extension with that ID (or it isn’t available to download).'); }
      if (r.statusCode !== 200) { r.resume(); return fail(502, 'The Chrome Web Store answered with an error (' + r.statusCode + ').'); }
      const parts = []; let n = 0;
      r.on('data', c => { n += c.length; if (n > MAX_BODY) { r.destroy(); fail(413, 'That extension is too large.'); } else parts.push(c); });
      r.on('end', () => { if (res.writableEnded || res.headersSent) return; const b = Buffer.concat(parts); if (b.length < 16) return fail(404, 'The Chrome Web Store didn’t send a download for that ID.'); res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': b.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); res.end(b); });
      r.on('error', () => fail(502, 'The download was interrupted.'));
    });
    up.on('timeout', () => { up.destroy(); fail(504, 'The Chrome Web Store took too long to answer.'); });
    up.on('error', () => fail(502, 'Couldn’t reach the Chrome Web Store.'));
  })(first, 0);
}

module.exports = { sjt, sjws, handle, frameCheck, jamendo, deezer, ai, lyrics, favicon, crx };
