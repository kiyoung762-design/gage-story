/* 가게스토리 서비스 워커
 * - 앱 껍데기(index·css·js·아이콘·표지)를 캐시해 두고 오프라인에서도 열린다.
 * - 모든 입력과 저장한 가게는 이 기기의 브라우저(localStorage)에만 남는다. 서버로 보내지 않는다. */
const CACHE = 'gage-story-v1';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './privacy.html',
  './js/data.js',
  './js/packs.js',
  './js/generator.js',
  './js/i18n.js',
  './js/app.js',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './splash.webp',
  './og-cover.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // 폰트 CDN 등은 그대로 둔다

  // 페이지 이동: 네트워크 우선(항상 최신 HTML), 실패하면 캐시된 껍데기
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 그 밖의 같은 사이트 자원: 캐시 우선, 없으면 네트워크
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
