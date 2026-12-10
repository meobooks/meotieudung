// Service Worker tối thiểu để app cài được như ứng dụng.
// Không cache gì: mọi request GET cùng origin đi thẳng vào mạng (pass-through).
// Không can thiệp Supabase, đăng nhập, realtime hay request ghi dữ liệu.
// Không có offline fallback nên không bao giờ hiển thị dữ liệu cũ.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(fetch(request));
});
