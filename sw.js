// Keeps the whole app on the device after the first visit.
// Change VERSION whenever any file changes, so installed apps pick up the update.
const VERSION = 'v26';
const SHELL = `nirig-shell-${VERSION}`, SOUND = 'nirig-sound-2'; // raise the number when a clip is recorded again under the same name
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'fonts/quicksand.woff2', 'audio/manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png',
  ...['app', 'intro', 'content', 'stories', 'store', 'audio', 'lib', 'camel', 'people', 'bodyfig', 'art', 'icons', 'scenes', 'story', 'tale', 'chapters', 'letters', 'games', 'test'].map((f) => `js/${f}.js`)];

self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('nirig-') && k !== SHELL && k !== SOUND) await caches.delete(k);
  await self.clients.claim();
  saveSounds();
})()));
// Download the voice quietly in the background, a few clips at a time.
async function saveSounds() {
  try {
    const m = await (await fetch('audio/manifest.json', { cache: 'no-cache' })).json(), c = await caches.open(SOUND);
    const list = [...m.letters.map((l) => `audio/letters/${l}.mp3`), ...m.voice.map((v) => `audio/voice/${v}.mp3`)];
    const next = async () => { for (let u; (u = list.shift());) if (!(await c.match(u))) { try { await c.add(u); } catch { /* try again next time */ } } };
    await Promise.all([next(), next(), next(), next()]);
  } catch { /* offline */ }
}
self.addEventListener('message', (e) => { if (e.data === 'sounds') e.waitUntil(saveSounds()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp3')) { e.respondWith(sound(e.request, u)); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: SHELL }).then((r) => r || fetch(e.request)));
});
// Safari asks for sound in pieces, so answer range requests from the saved copy.
async function sound(req, u) {
  const c = await caches.open(SOUND); let r = await c.match(u.href);
  if (!r) { r = await fetch(u.href); if (r.ok) await c.put(u.href, r.clone()); }
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || ''); if (!range || !r.ok) return r;
  const b = await r.arrayBuffer(), a = +range[1], z = range[2] ? Math.min(+range[2], b.byteLength - 1) : b.byteLength - 1;
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${b.byteLength}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
}
