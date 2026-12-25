/* hiệu ứng trang trí cho trang một mặt. Không đụng tới nội dung bài */
(() => {
  const tranh = $('#biaTranh'), bia = $('.bia'), MAU = ['#f0525f', '#ff9f43', '#4aa36c', '#4f7fe0', '#2596a8', '#e8703a', '#4b5296', '#2f8f7a'];
  const tat = () => giam || goc.classList.contains('tat-hu');
  const them = (cha, cls, x, y, html = '', song = 1500) => { const e = document.createElement('span'); e.className = cls; e.setAttribute('aria-hidden', 'true'); e.style.left = x + 'px'; e.style.top = y + 'px'; e.innerHTML = html; cha.append(e); if (song) setTimeout(() => e.remove(), song); return e; };

  /* nút tắt */
  if (nho.lay('hn_tat_hu', false)) goc.classList.add('tat-hu');
  const nut = document.createElement('button'); nut.type = 'button'; nut.className = 'nut-hu';
  const chu = () => { const t = goc.classList.contains('tat-hu'); nut.textContent = t ? 'Bật hiệu ứng' : 'Tắt hiệu ứng'; nut.setAttribute('aria-pressed', t); };
  nut.onclick = () => { nho.ghi('hn_tat_hu', goc.classList.toggle('tat-hu')); chu(); }; chu(); document.body.append(nut);

  /* tên nhảy từng chữ, không tách giữa một từ khi xuống dòng */
  const h1 = $('.bia h1'), ten = h1.textContent; let n = 0;
  h1.setAttribute('aria-label', ten);
  h1.innerHTML = ten.split(' ').map(tu => `<span style="display:inline-block;white-space:nowrap" aria-hidden="true">${[...tu].map(c => `<span class="kt" style="--n:${n++}">${c}</span>`).join('')}</span>`).join(' ');

  /* mây trôi và cánh hoa rơi trên tranh bìa */
  const may = '<svg viewBox="0 0 120 60"><path d="M18 50Q2 50 4 36t18-12Q26 6 48 8t26 18q26-6 34 8t-8 16z" fill="#fff" stroke="#232a5c" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  [[110, 6, 46, -4], [76, 20, 62, -30], [140, 2, 80, -55]].forEach(([w, t, s, d]) => { const e = them(tranh, 'may', 0, 0, may, 0); e.style.cssText = `--w:${w}px;--t:${t}%;--s:${s}s;--d:${d}s`; });
  for (let i = 0; i < 14; i++) { const e = them(tranh, 'canh-hoa', 0, 0, '', 0); e.style.cssText = `left:${(i * 7.7 + 4) % 108}%;--s:${7 + i % 5 * 1.3}s;--d:${-i * 1.1}s`; }

  /* tàu nhún nhẹ: bọc thêm một nhóm để không đè lên phép dời ga */
  const tau = $('#biaTranh .bia-tau'), nhun = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  nhun.setAttribute('class', 'tau-nhun'); nhun.append(...tau.childNodes); tau.append(nhun);

  /* khi tàu chạy: ガタンゴトン, khói, rồi bảng báo tới ga */
  let hen = [];
  const oTau = () => { const a = nhun.getBoundingClientRect(), k = bia.getBoundingClientRect(); return { x: a.left - k.left, y: a.top - k.top, w: a.width }; };
  const chay = i => {
    hen.forEach(clearTimeout); hen = []; $$('.bao-ga').forEach(e => e.remove());
    if (tat()) return;
    ['ガタン', 'ゴトン', 'ガタン', 'ゴトン'].forEach((t, k) => hen.push(setTimeout(() => {
      const p = oTau(), e = them(bia, 'chu-bay', p.x + p.w * (k % 2 ? .65 : .1), p.y - 6, `<span lang="ja">${t}</span>`);
      e.style.setProperty('--dx', (k % 2 ? 30 : -30) + 'px'); e.style.setProperty('--r', (k % 2 ? 12 : -12) + 'deg'); e.style.setProperty('--m', MAU[(i + k) % 8]);
      them(bia, 'khoi', p.x + p.w * .2, p.y);
    }, k * 270)));
    hen.push(setTimeout(() => { const p = oTau(); them(bia, 'bao-ga', Math.max(110, Math.min(bia.clientWidth - 110, p.x + p.w / 2)), p.y - 68, `<b lang="ja">とうちゃく！</b>${$$('.tuyen b')[i].textContent}`, 2600); }, 1300));
  };
  document.addEventListener('toi-ga', e => chay(e.detail));

  /* hai lề mỗi phần: một nhân vật và một chữ tượng thanh */
  const CAP = [['meo', 'se'], ['hau', 'ech'], ['qua', 'cu'], ['ech', 'nhim'], ['nhim', 'se'], ['qua', 'meo'], ['nhim', 'cu'], ['cu', 'meo']];
  $$('.o-ga').forEach((o, i) => CAP[i].forEach((k, j) => o.insertAdjacentHTML('beforeend', `<div class="le ${j ? 'phai' : 'trai'}" aria-hidden="true" style="--m:${MAU[(i + j * 3) % 8]}"><div>${svgNV(k)}<span lang="ja">${NV[k].jp}</span></div></div>`)));

  /* bấm nhân vật hoặc chỗ trống: chữ bật ra */
  const KEU = ['ピカッ', 'ポン', 'キラキラ', 'わくわく', 'やった'];
  let dem = 0;
  document.addEventListener('pointerdown', e => {
    if (tat() || e.button || e.target.closest('a,button,summary,input,dialog,table,pre,p,li,h1,h2,h3,h4')) return;
    const nv = e.target.closest('.le .nv'), t = nv ? nv.parentElement.querySelector('span').textContent : KEU[dem++ % KEU.length];
    const x = them(document.body, 'chu-bay', e.pageX - 30, e.pageY - 24, `<span lang="ja">${t}</span>`); x.style.setProperty('--m', MAU[dem % 8]); x.style.setProperty('--r', (dem % 2 ? 10 : -10) + 'deg');
  });

  /* tô bút dạ khi đề mục hiện ra */
  const io = new IntersectionObserver(ds => ds.forEach(d => { if (d.isIntersecting) { d.target.classList.add('to'); io.unobserve(d.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.o-ga h2').forEach(h => { h.innerHTML = `<span class="but">${h.innerHTML}</span>`; io.observe(h); });

  /* lần đầu vào trang, tàu đã bắt đầu chạy trước khi file này nạp */
  chay(Math.max(0, $$('.tuyen li').findIndex(li => li.classList.contains('on'))));
})();
