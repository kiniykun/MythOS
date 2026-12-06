/* Start here: restore saved data from free cloud storage (if set up), then run the server. */
const path = require('path'), persist = require('./persist');
const DATA = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
(async () => {
  try { await persist.restore(DATA); } catch (e) { console.log('Cloud restore skipped:', e.message); }
  require('./server.js');
  let bye = false; const stop = async () => { if (bye) return; bye = true; try { await persist.flush(DATA); } catch (e) {} process.exit(0); };
  process.on('SIGTERM', stop); process.on('SIGINT', stop);
})();
