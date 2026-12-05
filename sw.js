// 휴대폰에 '앱'으로 설치되게 하는 최소 서비스워커 (저장해 두는 것 없이 늘 서버에서 새로 받음)
// 화면(html)은 휴대폰이 기억해 둔 옛 화면을 쓰지 않고 매번 새로 받아 옴
// v3: 알림 아이콘 정리
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => fetch(e.request)));
  else e.respondWith(fetch(e.request));
});

// 승인·반려 알림 (사원관리 PC가 보냄) → 잠금 화면에 표시, 누르면 앱 열기
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { t: '휴가 신청', b: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.t || '휴가 신청', {
    body: d.b || '', badge: 'badge-96.png?v=2', icon: 'icon-blank.png',   // 오른쪽 큰 아이콘: 비우면 크롬이 'H' 동그라미를 넣어서 투명 그림을 넣음 tag: d.id || 'huga', data: { id: d.id || '' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) { c.postMessage({ 알림: e.notification.data && e.notification.data.id }); return c.focus(); }
    return self.clients.openWindow('./?n=' + encodeURIComponent((e.notification.data && e.notification.data.id) || ''));
  }));
});
