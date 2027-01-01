/* Service worker của Kem: cho phép cài thành app và mở được khi mất mạng.
   Chiến lược "mạng trước": có mạng thì luôn lấy bản mới nhất (để cập nhật tự động),
   mất mạng thì dùng bản đã lưu. */
const CACHE = 'kem-v7';
// Bài học riêng do người dùng tự chọn từ máy (xem goc.js): không xóa khi cập nhật Kem
const HOC = 'kem-hoc';
const HOC_PATH = new URL('hoc/', self.registration.scope).pathname;
const SHELL = ['./', 'index.html', 'goc.js', 'tieng.js', 'app.js', 'style.css', 'y2k.css', 'night.css', 'goc.css',
  'manifest.webmanifest', 'assets/logo.png', 'assets/icon-192.png', 'assets/icon-512.png',
  ...['index.html', 'words.js', 'english-words.js', 'english-lessons.js', 'chinese-words.js', 'chinese-lessons.js',
    'chinese-pinyin.js', 'explain.js', 'hanzi-writer.min.js', 'strokes.js'].map(f => 'tieng/' + f)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== HOC).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // File của Kem: luôn hỏi lại máy chủ (bỏ qua bộ nhớ tạm 10 phút của GitHub) để thấy bản sửa ngay
  const url = new URL(e.request.url), same = url.origin === self.location.origin;
  if (same && url.pathname.startsWith(HOC_PATH)) { // Góc học: chỉ đọc từ máy, không hỏi mạng
    e.respondWith(url.pathname === HOC_PATH + '__ping' ? new Response('kem-hoc')
      : caches.open(HOC).then(c => c.match(url.origin + url.pathname)).then(hit => hit || new Response('Không có file này', { status: 404 })));
    return;
  }
  e.respondWith(
    (same ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request))
      .then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(hit => hit || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined)))
  );
});
