/* Free-hosting storage: Render's free plan wipes the server's files whenever it sleeps or redeploys.
   If UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set (a free Upstash Redis database),
   accounts, sessions and Messages are copied there and restored at start. No extra packages needed. */
const fs = require('fs'), path = require('path');
const URL_ = (process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, ''), TOK = process.env.UPSTASH_REDIS_REST_TOKEN || '';
const ON = !!(URL_ && TOK), FILES = ['users.json', 'sessions.json', 'servers.json'], CHUNK = 400000, PFX = 'mythos:';
const timers = {}, last = {};

async function cmd(c) { // one Redis command over HTTPS
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(c) });
  const j = await r.json().catch(() => ({})); if (!r.ok || j.error) throw new Error(j.error || ('HTTP ' + r.status)); return j.result;
}
async function push(name, text) {
  const n = Math.max(1, Math.ceil(text.length / CHUNK));
  for (let i = 0; i < n; i++) await cmd(['SET', PFX + name + ':' + i, text.slice(i * CHUNK, (i + 1) * CHUNK)]);
  await cmd(['SET', PFX + name + ':n', String(n)]);   // written last, so a half-finished save is never read
}
async function pull(name) {
  const n = +(await cmd(['GET', PFX + name + ':n']) || 0); if (!n) return null;
  let out = ''; for (let i = 0; i < n; i++) out += (await cmd(['GET', PFX + name + ':' + i])) || ''; return out;
}
/* called after every local save: copy to the cloud a moment later (batched) */
function queue(file) {
  if (!ON) return; const name = path.basename(file); if (FILES.indexOf(name) < 0) return;
  clearTimeout(timers[name]);
  timers[name] = setTimeout(async () => {
    try { const t = fs.readFileSync(file, 'utf8'); if (t === last[name]) return; await push(name, t); last[name] = t; }
    catch (e) { console.log('Cloud save failed (will retry on the next change):', e.message); }
  }, 1500);
}
async function restore(dir) {
  if (!ON) return; fs.mkdirSync(dir, { recursive: true });
  for (const name of FILES) {
    try { const t = await pull(name); if (t) { fs.writeFileSync(path.join(dir, name), t, { mode: 0o600 }); last[name] = t; console.log('Restored', name, 'from cloud storage'); } }
    catch (e) { console.log('Could not restore', name + ':', e.message); }
  }
}
async function flush(dir) { // on shutdown, push anything pending
  if (!ON) return; for (const name of FILES) { clearTimeout(timers[name]); try { const t = fs.readFileSync(path.join(dir, name), 'utf8'); if (t !== last[name]) await push(name, t); } catch (e) {} }
}
module.exports = { ON, queue, restore, flush };
