/* trang bìa: bấm chấm nào thì tàu chạy tới ga đó, nội dung hiện bên dưới. Không có JS thì chấm vẫn là link thường */
(() => {
  const svg = $('#biaTranh svg'), tau = $('#biaTranh .bia-tau'), hinh = tau.firstElementChild, cham = $$('.tuyen li'), o = $$('.o-ga'), lk = $$('.tuyen a');
  const b = hinh.getBBox(), day = 546 + (b.y + b.height) * .84, co = .6, giua = b.x + b.width / 2, nua = b.width * co / 2;
  hinh.setAttribute('transform', `translate(0 ${day - (b.y + b.height) * co}) scale(${co})`);
  tau.style.animation = 'none';
  $$('#biaTranh .canh circle').forEach(c => { if (+c.getAttribute('cy') < 200) c.remove(); }); // mặt trăng bị mép trên cắt
  let ga = 0;
  const viTri = i => {
    const m = svg.getScreenCTM().inverse(), x = v => new DOMPoint(v, 0).matrixTransform(m).x, r = $('i', cham[i]).getBoundingClientRect(), k = svg.getBoundingClientRect();
    return Math.max(x(k.left) + nua + 8, Math.min(x(k.right) - nua - 8, x(r.left + r.width / 2))) - giua * co;
  };
  const dat = (i, chay = true) => { tau.style.transition = chay ? 'transform 1.2s cubic-bezier(.3,.6,.2,1)' : 'none'; tau.style.transform = `translate(${viTri(i)}px,0)`; };
  const mo = (i, cuon) => {
    ga = i;
    o.forEach((e, j) => e.hidden = j !== i);
    cham.forEach((li, j) => { li.classList.toggle('on', j === i); j === i ? lk[j].setAttribute('aria-current', 'true') : lk[j].removeAttribute('aria-current'); });
    $$('.dau-lk a').forEach(a => { const t = a.getAttribute('href').slice(1); a.classList.toggle('on', t === tep[i] || (t === 'bai-1' && i > 0 && i < 7)); });
    dat(i);
    document.dispatchEvent(new CustomEvent('toi-ga', { detail: i }));
    if (cuon) { $('.o-ten', o[i]).focus({ preventScroll: true }); scrollTo({ top: $('.tuyen').getBoundingClientRect().top + scrollY - innerHeight * .46, behavior: giam ? 'auto' : 'smooth' }); }
  };
  const tep = lk.map(a => a.getAttribute('href').slice(1));
  const tuHash = () => Math.max(0, tep.indexOf(location.hash.slice(1)));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), i = a ? tep.indexOf(a.getAttribute('href').slice(1)) : -1;
    if (i < 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, '', '#' + tep[i]); mo(i, true);
  });
  addEventListener('popstate', () => mo(tuHash(), false));
  addEventListener('resize', () => dat(ga, false));
  tau.style.transition = 'none'; tau.style.transform = 'translate(-2200px,0)'; tau.getBoundingClientRect();
  mo(tuHash(), false);
})();
