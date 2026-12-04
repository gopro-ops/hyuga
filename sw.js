// 휴대폰에 '앱'으로 설치되게 하는 최소 서비스워커 (저장해 두는 것 없이 늘 서버에서 새로 받음)
// 화면(html)은 휴대폰이 기억해 둔 옛 화면을 쓰지 않고 매번 새로 받아 옴
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => fetch(e.request)));
  else e.respondWith(fetch(e.request));
});
