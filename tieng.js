/* =========================================================
   Học tiếng — app học tiếng Trung, Anh, Nhật nằm trong thư mục tieng/,
   mở trong khung riêng. Tiến độ ở localStorage với khóa "tan:...".
   ========================================================= */
const tieng = { hash: '' };
const TIENG_KEYS = () => Object.keys(localStorage).filter(k => k.startsWith('tan:'));
const TIENG_LANGS = { zh: 'Tiếng Trung', en: 'Tiếng Anh', ja: 'Tiếng Nhật' };

function viewTieng() {
  return `<div class="page-h goc-h"><h2>🗣️ Học tiếng</h2><span class="sp"></span><button class="btn blue sm" data-act="gocFull">⛶ Toàn màn hình</button></div>
    <div class="goc-wrap"><div class="goc-wait">Đang mở bài học...</div><iframe id="tiengFrame" title="Học tiếng" allow="microphone; autoplay; fullscreen"></iframe></div>`;
}
function tiengMount() {
  const f = $('#tiengFrame');
  if (!f || f.dataset.on) return;
  f.dataset.on = '1';
  f.addEventListener('load', () => {
    f.parentElement.querySelector('.goc-wait')?.remove();
    try { // nhớ mục đang học để quay lại đúng chỗ
      const w = f.contentWindow, keep = () => { tieng.hash = w.location.hash; };
      keep(); w.addEventListener('hashchange', keep);
    } catch (e) { /* mở bằng file trên máy: bỏ qua */ }
  });
  f.src = 'tieng/index.html' + tieng.hash;
}

/* Tiến độ trong file sao lưu của Kem */
function tiengBackup() {
  const o = Object.fromEntries(TIENG_KEYS().map(k => [k.slice(4), gocRead(k)]));
  return Object.keys(o).length ? o : undefined;
}
function tiengRestore(d) {
  TIENG_KEYS().forEach(k => localStorage.removeItem(k));
  Object.entries(d).forEach(([k, v]) => localStorage.setItem('tan:' + k, JSON.stringify(v)));
}

/* Thẻ trên trang Học tập */
function tiengCard() {
  const day = (gocRead('tan:data') || {})['day-' + todayStr()] || {}, l = day.l || {};
  const rows = Object.entries(TIENG_LANGS).filter(([k]) => l[k]).map(([k, t]) => {
    const x = l[k], parts = [[x.c, 'thẻ từ'], [x.u, 'bài học'], [x.s, 'câu nghe nói'], [x.m, 'lượt chat'], [x.w, 'lượt viết']].filter(p => p[0]);
    return parts.length ? `<div class="prow"><span>${t}</span><span class="pill green">${parts.map(p => `${p[0]} ${p[1]}`).join(' · ')}</span></div>` : '';
  }).join('');
  return `<section class="card span-12"><div class="card-h"><h2>${icon('🗣️', 'blue')} Học tiếng hôm nay</h2><span class="sp"></span><a class="link" href="#tieng">Vào học →</a></div>${rows || '<small>Hôm nay chưa học. Vào ôn vài thẻ từ nhé!</small>'}</section>`;
}
