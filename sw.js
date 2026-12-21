// 농업경제 뉴스보드: 홈 화면 앱 설치용 (기사는 늘 최신으로 받아 오도록 저장하지 않음)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
