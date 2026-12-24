'use strict';
// Checks every source link the essays cite. Only a link that is really gone
// fails the run: HTTP 404 or 410, or a host that no longer exists. Sites that
// refuse robots (401, 403, 429, 451, 999), time out or answer 5xx are reported
// as "blocked" or "unknown" and do not fail it, because they usually open in a
// browser. Run weekly by .github/workflows/link-check.yml.
//
//   node scripts/check-links.cjs             check every source link
//   node scripts/check-links.cjs URL [URL]   check only the URLs given

const essays = require('../all-essays.cjs');

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const TIMEOUT = 20000;
const WORKERS = 8;
const BLOCKED = new Set([401, 403, 405, 406, 429, 451, 999]);
const GONE = new Set([404, 410]);
const GONE_HOST = new Set(['ENOTFOUND']);

function targets() {
  const args = process.argv.slice(2);
  const map = new Map();
  if (args.length) { args.forEach(u => map.set(u, ['(command line)'])); return map; }
  for (const e of essays) for (const s of e.sources || []) {
    const url = s[1];
    if (!/^https?:\/\//.test(url)) continue;
    if (!map.has(url)) map.set(url, []);
    map.get(url).push(e.slug);
  }
  return map;
}

async function request(url, method) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { method, redirect: 'follow', signal: ctl.signal, headers: { 'User-Agent': UA, Accept: 'text/html,application/pdf,*/*' } });
    if (res.body) await res.body.cancel().catch(() => {});
    return { status: res.status };
  } catch (err) {
    return { error: (err.cause && err.cause.code) || err.name || 'error' };
  } finally { clearTimeout(timer); }
}

function classify(r) {
  if (r.error) return GONE_HOST.has(r.error) ? 'broken' : 'unknown';
  if (r.status < 400) return 'ok';
  if (GONE.has(r.status)) return 'broken';
  if (BLOCKED.has(r.status)) return 'blocked';
  return 'unknown';
}

async function check(url) {
  // Some servers answer HEAD with 404 or 405 and GET with the page, so a
  // HEAD that does not say ok is always tried again with GET.
  let r = await request(url, 'HEAD');
  if (classify(r) !== 'ok') r = await request(url, 'GET');
  // A broken result is confirmed once more before it is believed.
  if (classify(r) === 'broken') r = await request(url, 'GET');
  return { url, result: r, kind: classify(r) };
}

(async () => {
  const map = targets();
  const urls = [...map.keys()];
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(WORKERS, urls.length) }, async () => {
    while (next < urls.length) out.push(await check(urls[next++]));
  }));
  const by = k => out.filter(o => o.kind === k);
  const detail = o => (o.result.status || o.result.error) + '  ' + o.url + '  (' + map.get(o.url).join(', ') + ')';
  for (const k of ['blocked', 'unknown']) if (by(k).length) {
    console.log('\n' + k + ' (' + by(k).length + '), not a failure:');
    by(k).forEach(o => console.log('  ' + detail(o)));
  }
  const broken = by('broken');
  if (broken.length) {
    console.log('\nbroken (' + broken.length + '):');
    broken.forEach(o => console.log('  ' + detail(o)));
  }
  console.log('\nChecked ' + urls.length + ' links: ' + by('ok').length + ' ok, ' + by('blocked').length + ' blocked, ' + by('unknown').length + ' unknown, ' + broken.length + ' broken.');
  process.exit(broken.length ? 1 : 0);
})();
