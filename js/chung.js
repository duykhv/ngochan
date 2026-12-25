/* dùng chung mọi trang */
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nho = { lay: (k, d) => { try { return JSON.parse(localStorage[k]) ?? d; } catch (e) { return d; } }, ghi: (k, v) => { try { localStorage[k] = JSON.stringify(v); } catch (e) { } } };
const goc = document.documentElement;

/* âm thanh tự tạo bằng Web Audio, mặc định tắt */
const Tieng = {
  bat: nho.lay('hn_tieng', false), ac: null,
  mo() { if (!this.ac) { this.ac = new (window.AudioContext || window.webkitAudioContext)(); this.ra = this.ac.createGain(); this.ra.gain.value = .5; this.ra.connect(this.ac.destination); } if (this.ac.state === 'suspended') this.ac.resume(); return this.ac; },
  not(f, t = 0, d = .3, v = .2, kieu = 'triangle') { const a = this.ac, o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t; o.type = kieu; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(this.ra); o.start(n); o.stop(n + d + .05); },
  on(t = 0, d = .12, v = .25, f = 400) { const a = this.ac, b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; l.type = 'lowpass'; l.frequency.value = f; g.gain.value = v; s.connect(l).connect(g).connect(this.ra); s.start(a.currentTime + t); },
  phat(k) {
    if (!this.bat || !nutTieng) return; this.mo(); const n = (...a) => this.not(...a);
    ({ cua: () => { this.on(0, .4, .12, 1400); n(880, .32, .12, .08); }, bip: () => { n(1568, 0, .1, .1, 'square'); n(2093, .09, .16, .08, 'square'); }, dau: () => { this.on(0, .16, .9, 220); n(120, 0, .16, .4, 'sine'); }, go: () => this.on(0, .07, .8, 900),
      dung: () => n(1318, 0, .4, .16), sai: () => { n(220, 0, .16, .16, 'square'); n(185, .14, .26, .14, 'square'); }, coi: () => { n(370, 0, 1, .16, 'sawtooth'); n(466, 0, 1, .12, 'sawtooth'); },
      nhac: () => [659, 784, 988, 1175, 988, 1318, 1175].forEach((f, i) => { n(f, i * .19, .7, .13); n(f / 2, i * .19, .5, .05, 'sine'); }), gatan: () => { this.on(0, .07, .5, 260); this.on(.11, .06, .35, 220); }, no: () => { this.on(0, .5, .7, 300); this.on(.18, .5, .16, 3200); } })[k]?.();
  }
};
const nutTieng = $('#tieng');
if (nutTieng) { const ve = () => nutTieng.setAttribute('aria-pressed', Tieng.bat); ve(); nutTieng.onclick = () => { Tieng.bat = !Tieng.bat; nho.ghi('hn_tieng', Tieng.bat); ve(); Tieng.phat('nhac'); document.dispatchEvent(new Event('doi-tieng')); }; }

/* khách chớp mắt */
if (!giam) setInterval(() => { const a = $$('.nv'); const n = a[Math.random() * a.length | 0]; if (n) { n.classList.add('chop'); setTimeout(() => n.classList.remove('chop'), 170); } }, 900);

/* bong bóng thoại */
let bongCu;
function noi(x, y, html) { bongCu?.remove(); const b = document.createElement('div'); b.className = 'bong'; b.innerHTML = html; b.style.left = Math.min(innerWidth - 145, Math.max(145, x)) + 'px'; b.style.top = Math.max(210, y) - 14 + 'px'; document.body.append(b); bongCu = b; setTimeout(() => b.remove(), 3600); return b; }
const loiNV = k => `<b lang="ja">${NV[k].jp}</b><i>${NV[k].ro}</i> ${NV[k].nghia}`;
document.addEventListener('click', e => { const c = e.target.closest('.cho'); if (!c || !nutTieng) return; const r = c.getBoundingClientRect(); noi(r.left + r.width / 2, r.top, loiNV(c.dataset.nv)); Tieng.phat('dung'); });

/* xem ảnh, xem báo cáo */
const xem = $('#xem'), than = $('#xemThan');
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]'), b = e.target.closest('[data-bc]');
  if (z) { $('#xemTen').textContent = z.dataset.cap; $('#xemTai').hidden = true; than.className = 'xem-than'; than.innerHTML = `<img src="${z.dataset.zoom}" alt="${z.dataset.cap}">`; xem.showModal(); than.scrollTop = 0; }
  if (b) { const i = b.dataset.bc; $('#xemTen').textContent = `Báo cáo Bài ${i}`; const t = $('#xemTai'); t.hidden = false; t.href = `assets/pdf/b${i}.pdf`; than.className = 'xem-than'; than.innerHTML = Array.from({ length: +b.dataset.n }, (_, k) => `<img src="assets/pages/b${i}-${k + 1}.webp" alt="Trang ${k + 1}" width="1159" height="1637" loading="lazy">`).join(''); xem.showModal(); than.scrollTop = 0; Tieng.phat('bip'); }
  if (e.target.closest('[data-dong]') || e.target === xem) xem.close();
});

/* mục lục: đánh dấu mục đang đọc */
const mucLuc = $$('.muc-luc a');
if (mucLuc.length) { const m = mucLuc.map(a => $(a.getAttribute('href'))); const ve = () => { let n = 0; m.forEach((e, i) => { if (e.getBoundingClientRect().top < innerHeight * .35) n = i; }); mucLuc.forEach((a, i) => { a.classList.toggle('dang', i === n); i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }; ve(); addEventListener('scroll', ve, { passive: true }); addEventListener('resize', ve); }

/* pháo hoa ドーン */
function phaoHoa(cv, x, y, chu = true) {
  const c = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight; const M = ['#ffcb2e', '#f0525f', '#7be0d0', '#fff', '#ff9cc0'], h = Array.from({ length: 74 }, (_, i) => { const g = i / 74 * 6.283, v = 2 + (i % 3) * 1.7 + Math.random() * .7; return { x, y, a: Math.cos(g) * v, b: Math.sin(g) * v, m: M[i % 5] }; }); let t = 0;
  if (chu) noi(x, y - 60, '<b lang="ja">ドーン</b><i>do-on</i> Tiếng pháo hoa nổ, âm thanh thật.'); Tieng.phat('no');
  (function v() { c.clearRect(0, 0, cv.width, cv.height); t++; h.forEach(p => { p.x += p.a; p.y += p.b; p.b += .045; p.a *= .985; c.globalAlpha = Math.max(0, 1 - t / 80); c.fillStyle = p.m; c.strokeStyle = K; c.lineWidth = 2; c.beginPath(); c.arc(p.x, p.y, 5.5, 0, 7); c.fill(); c.stroke(); }); if (t < 80) requestAnimationFrame(v); else c.clearRect(0, 0, cv.width, cv.height); })();
}
