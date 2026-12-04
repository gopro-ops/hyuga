// 휴대폰에 '앱'으로 설치되게 하는 최소 서비스워커 (저장해 두는 것 없이 늘 서버에서 새로 받음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(fetch(e.request)); });
