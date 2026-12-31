/* =========================================================
   Góc học — mở bộ bài học riêng của bạn ngay trong Kem.
   Bài và hình KHÔNG nằm trong mã nguồn hay trên GitHub: bạn chọn thư mục
   trên máy, Kem cất vào bộ nhớ trình duyệt (Cache "kem-hoc"), sw.js đọc
   từ đó và trả về ở địa chỉ hoc/...
   ========================================================= */
const GOC_CACHE = 'kem-hoc', GOC_DATA = 'goc-khoa-hoc-v1', GOC_META = 'kem-goc-khoa';
const GOC_TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml' };
const goc = { has: null, busy: '', err: '', hash: '' };
const gocUrl = p => new URL('hoc/' + p, location.href.split(/[?#]/)[0]).href;
const gocOk = () => location.protocol.startsWith('http') && 'caches' in window && 'serviceWorker' in navigator;
const gocRead = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const gocRefresh = () => { if (['goc', 'study'].includes(route())) render(); };

async function gocCheck() {
  try { goc.has = gocOk() && !!(await (await caches.open(GOC_CACHE)).match(gocUrl('index.html'))); }
  catch (e) { goc.has = false; }
  gocRefresh();
}

/* Chờ service worker bản mới sẵn sàng (sau khi cập nhật Kem có thể mất một chút) */
async function gocServing() {
  for (let i = 0; i < 24; i++) {
    try { const r = await fetch(gocUrl('__ping')); if (r.ok && await r.text() === 'kem-hoc') return true; } catch (e) { /* thử lại */ }
    await new Promise(r => setTimeout(r, 250));
  }
  return false;
}

function viewGoc() {
  const box = (e, title, body) => `<div class="page-h"><h2>🎀 Góc học</h2></div><section class="card goc-empty"><div class="goc-ico">${e}</div><h3>${title}</h3>${body}</section>`;
  if (!gocOk()) return box('🌐', 'Góc học cần mở Kem bằng link hoặc app đã cài', '<p>Bạn đang mở Kem bằng file trên máy nên chưa dùng được trang này.</p>');
  if (goc.busy) return box('📦', 'Đang đưa bài vào Kem', `<p id="gocBusy">${esc(goc.busy)}</p>`);
  if (goc.has === null) return box('🎀', 'Đang mở...', '');
  if (!goc.has) return box('📂', 'Đưa thư mục Góc học vào Kem', `
    <p>Chọn thư mục có file <b>index.html</b> và thư mục <b>img</b>. Chỉ cần làm một lần trên mỗi máy.</p>
    <p>Trình duyệt sẽ hỏi có muốn "tải lên" không. Bài chỉ được cất trong trình duyệt trên máy này, không gửi lên mạng.</p>
    ${goc.err ? `<p class="goc-err">⚠️ ${esc(goc.err)}</p>` : ''}
    <button class="btn primary" data-act="gocPick">📂 Chọn thư mục</button>`);
  return `<div class="page-h goc-h"><h2>🎀 Góc học</h2><span class="sp"></span>
      <button class="btn blue sm" data-act="gocFull">⛶ Toàn màn hình</button>
      <button class="btn ghost sm" data-act="gocPick">🔄 Cập nhật bài</button>
      <button class="btn danger sm" data-act="gocRemove">Gỡ khỏi Kem</button></div>
    <div class="goc-wrap"><div class="goc-wait" id="gocWait">Đang mở bài học...</div><iframe id="gocFrame" title="Góc học" allow="fullscreen"></iframe></div>`;
}

/* Gọi sau khi trang được vẽ */
async function gocMount() {
  const f = $('#gocFrame');
  if (!f || f.dataset.on) return;
  f.dataset.on = '1';
  const ok = await gocServing();
  if (!f.isConnected) return;
  if (!ok) { $('#gocWait').innerHTML = 'Chưa mở được bài học. <button class="btn primary sm" data-act="gocReload">Tải lại Kem</button>'; return; }
  f.addEventListener('load', () => {
    const w = f.contentWindow;
    $('#gocWait')?.remove();
    const keep = () => { goc.hash = w.location.hash; };
    keep(); w.addEventListener('hashchange', keep);
    try { // nhớ danh sách khóa để hiện tiến độ ở trang Học tập
      const list = w.eval('courses().filter(c=>!c.demo).map(c=>({id:c.id,name:c.name,ids:c.lessons.map(l=>l.id)}))');
      localStorage.setItem(GOC_META, JSON.stringify(list));
    } catch (e) { /* bộ bài khác kiểu: bỏ qua phần tiến độ */ }
  });
  f.src = gocUrl('index.html') + goc.hash;
}

async function gocImport(files) {
  goc.err = '';
  const path = f => f.webkitRelativePath || f.name;
  const depth = f => path(f).split('/').length;
  let root = null;
  for (const f of files.filter(f => f.name === 'index.html').sort((a, b) => depth(a) - depth(b)))
    if ((await f.text()).includes(GOC_DATA)) { root = path(f).slice(0, -'index.html'.length); break; }
  if (root === null) { goc.err = 'Không thấy index.html của Góc học trong thư mục này.'; toast(goc.err, 'err'); gocRefresh(); return; }
  const ext = f => f.name.split('.').pop().toLowerCase();
  const list = files.filter(f => path(f).startsWith(root) && GOC_TYPES[ext(f)])
    .sort((a, b) => (path(a) === root + 'index.html') - (path(b) === root + 'index.html')); // index.html ghi sau cùng
  try {
    goc.busy = `0/${list.length} file`; gocRefresh();
    const c = await caches.open(GOC_CACHE), keep = new Set();
    for (let i = 0; i < list.length; i++) {
      const f = list[i], url = gocUrl(path(f).slice(root.length).split('/').map(encodeURIComponent).join('/'));
      await c.put(url, new Response(f, { headers: { 'Content-Type': GOC_TYPES[ext(f)] } }));
      keep.add(url);
      if (i % 10 === 0 && $('#gocBusy')) $('#gocBusy').textContent = `${i + 1}/${list.length} file`;
    }
    for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
    try { await navigator.storage.persist(); } catch (e) { /* không bắt buộc */ }
    toast(`🎀 Đã đưa ${list.length} file vào Kem`);
  } catch (e) {
    goc.err = 'Không cất được bài vào trình duyệt. Có thể ổ đĩa sắp đầy.'; toast(goc.err, 'err');
  }
  goc.busy = '';
  await gocCheck();
}

/* Thẻ tiến độ trên trang Học tập */
function gocCard() {
  const meta = goc.has && gocRead(GOC_META);
  if (!Array.isArray(meta) || !meta.length) return '';
  const done = (gocRead(GOC_DATA) || {}).done || {};
  return `<section class="card span-12"><div class="card-h"><h2>${icon('🎀', 'pink')} Góc học</h2><span class="sp"></span><a class="link" href="#goc">Vào học →</a></div>
    ${meta.map(c => { const n = c.ids.filter(id => done[id]).length; return `<div class="prow"><span>${esc(c.name)}</span>${bar(n / c.ids.length * 100)}<span class="pv">${n}/${c.ids.length}</span></div>`; }).join('')}</section>`;
}

const GOC_ACTIONS = {
  gocPick: () => {
    const i = document.createElement('input');
    i.type = 'file'; i.webkitdirectory = true; i.multiple = true;
    i.onchange = () => { if (i.files.length) gocImport([...i.files]); };
    i.click();
  },
  gocFull: () => $('.goc-wrap').requestFullscreen().catch(() => toast('Trình duyệt không cho mở toàn màn hình', 'err')),
  gocReload: () => location.reload(),
  gocRemove: async () => {
    if (!(await askConfirm('Gỡ bài học khỏi Kem? Bài đã học xong và lịch học vẫn được giữ. Muốn học lại thì chọn thư mục lần nữa.', { ok: 'Gỡ khỏi Kem' }))) return;
    await caches.delete(GOC_CACHE);
    goc.hash = ''; goc.has = false;
    $('#view').innerHTML = ''; render(); toast('Đã gỡ Góc học khỏi Kem');
  },
};
