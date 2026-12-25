/* Tranh vẽ riêng cho Tuyến Ngọc Hân: hành khách, đoàn tàu, phong cảnh tám ga. Nét mực chàm dày, màu phẳng. */
const K = '#232a5c';
const P = (d, f = 'none', x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const B = (x, y, w, h, f = 'none', r = 3, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C = (x, y, r, f = 'none', e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E = (x, y, a, b, f = 'none', e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const T = (x, y, s, f, t, e = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" stroke="none" text-anchor="middle" ${e}>${t}</text>`;
const N = 'stroke="none"';
const G = (h, w = 5, e = '') => `<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none" ${e}>${h}</g>`;
const day = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const doc = (x, y, s, f, chu) => [...chu].map((c, i) => T(x, y + i * s * 1.06, s, f, c === 'ー' ? '｜' : c)).join('');

/* ---------- hành khách: khung 120 x 140 ---------- */
const mat = (a, b, y, r = 4.6) => `<g class="mat">${C(a, y, r, K, N)}${C(b, y, r, K, N)}${C(a + 1.6, y - 1.8, 1.5, '#fff', N)}${C(b + 1.6, y - 1.8, 1.5, '#fff', N)}</g><g class="nham">${P(`M${a - 6} ${y}q6 5 12 0M${b - 6} ${y}q6 5 12 0`)}</g>`;
const ma = (a, b, y) => E(a, y, 6, 4, '#ff9c9c', N) + E(b, y, 6, 4, '#ff9c9c', N);
const NV = {
  meo: { ten: 'Miu trưởng tàu', jp: 'ニャーニャー', ro: 'nyaa-nyaa', nghia: 'Tiếng mèo kêu. Từ này có âm thanh thật.', nhom: 1,
    ve: P('M26 142c0-30 12-44 34-44s34 14 34 44z', '#3d55b8') + P('M50 100l10 12 10-12', '#fff') + P('M57 111l3-4 3 4 3 18-6 7-6-7z', '#f0525f') + C(44, 128, 3, '#ffcb2e') + C(76, 128, 3, '#ffcb2e')
      + P('M24 58L18 24l26 14M96 58l6-34-26 14', '#ffb45e') + P('M20 70c0-24 16-36 40-36s40 12 40 36-18 34-40 34-40-10-40-34z', '#fff6e2') + P('M74 36c16 3 26 14 26 32-10 2-22-8-26-32z', '#ffb45e', N)
      + P('M20 70c0-24 16-36 40-36s40 12 40 36-18 34-40 34-40-10-40-34z') + ma(34, 86, 82) + mat(45, 75, 72) + P('M57 79h6l-3 4z', '#f0525f', 'stroke-width="2.5"') + P('M50 85q5 6 10-1 5 7 10 1') + P('M12 74l12 2M12 86l12-3M108 74l-12 2M108 86l-12-3', 'none', 'stroke-width="3"')
      + P('M26 46C28 22 44 12 60 12s32 10 34 34c-20-9-48-9-68 0z', '#3d55b8') + P('M26 46c20-9 48-9 68 0l2 9c-24-9-48-9-72 0z', '#f0525f') + C(60, 27, 7, '#ffcb2e') },
  ech: { ten: 'Ếch quên ô', jp: 'びしょびしょ', ro: 'bisho-bisho', nghia: 'Ướt sũng, nhẹp nháp. Tả trạng thái, không có tiếng.', nhom: 2,
    ve: P('M22 142c0-28 12-40 38-40s38 12 38 40z', '#ff8b7a') + P('M60 104v38') + C(52, 122, 2.6, K, N) + C(68, 122, 2.6, K, N)
      + P('M14 76c0-18 12-26 20-28-6-16 18-24 24-8h4c6-16 30-8 24 8 8 2 20 10 20 28 0 22-22 32-46 32S14 98 14 76z', '#93d37c') + C(35, 44, 10, '#fff') + C(85, 44, 10, '#fff') + `<g class="mat">${C(37, 46, 5, K, N)}${C(83, 46, 5, K, N)}</g><g class="nham">${P('M27 44q8 6 16 0M77 44q8 6 16 0')}</g>`
      + ma(28, 92, 78) + P('M36 80q24 18 48 0') + C(55, 66, 1.8, K, N) + C(65, 66, 1.8, K, N)
      + `<g class="giot">${P('M14 40c-5 8-7 14 0 15 7-1 5-7 0-15z', '#7fd6ee', 'stroke-width="3"')}${P('M106 52c-5 8-7 14 0 15 7-1 5-7 0-15z', '#7fd6ee', 'stroke-width="3"')}${P('M60 10c-5 8-7 14 0 15 7-1 5-7 0-15z', '#7fd6ee', 'stroke-width="3"')}</g>` },
  cu: { ten: 'Bà Cú', jp: 'さらさら', ro: 'sara-sara', nghia: 'Trong bài đọc: nước chảy róc rách, có âm thanh thật.', nhom: 1,
    ve: P('M18 142c-4-40 8-62 42-62s46 22 42 62z', '#c08b63') + P('M20 108c22 14 58 14 80 0l4 20c-28 14-60 14-88 0z', '#f0525f') + P('M30 122l4 12M46 127l2 12M74 127l-2 12M90 122l-4 12', 'none', 'stroke-width="3"')
      + P('M20 28c10 2 18 6 22 10 12-4 24-4 36 0 4-4 12-8 22-10-2 12-3 18 0 28 2 34-16 48-40 48S18 90 20 56c3-10 2-16 0-28z', '#d9a87c') + C(42, 62, 19, '#fff8ea') + C(78, 62, 19, '#fff8ea') + mat(43, 77, 63, 4.2) + P('M55 74l5 11 5-11z', '#ffb22e') + P('M61 60h-2', 'none') + P('M36 92q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0', 'none', 'stroke-width="3"') + P('M48 30q12-12 24 0q-3 10-12 10t-12-10z', '#fff8ea') },
  nhim: { ten: 'Nhím công sở', jp: 'いらいら', ro: 'ira-ira', nghia: 'Bực bội trong lòng. Không phát ra tiếng.', nhom: 2,
    ve: P('M26 142c0-28 10-40 34-40s34 12 34 40z', '#5c6b8f') + P('M46 104l14 14 14-14-5-6H51z', '#fff') + P('M56 116h8l4 18-8 8-8-8z', '#f0525f')
      + P('M60 108C30 108 12 96 8 84l10-4L4 64l14-2L8 42l16 3-3-20 16 11 3-20 14 14 6-20 6 20 14-14 3 20 16-11-3 20 16-3-10 20 14 2-14 16 10 4c-4 12-22 24-52 24z', '#8b6350')
      + P('M24 78c0-22 16-32 36-32s36 10 36 32-16 30-36 30-36-8-36-30z', '#ffe9cc') + mat(46, 74, 76) + P('M36 62l14 6M84 62l-14 6') + E(60, 86, 6, 4.5, K, N) + P('M49 98q11-8 22 0') + ma(33, 87, 90)
      + `<g class="gan" stroke="#f0525f" stroke-width="5">${P('M98 20q0 10 10 10M116 20q0 0 0 0M98 46q0-10 10-10M118 30q-6 0-6-10M118 36q-6 0-6 10')}</g>` },
  se: { ten: 'Sẻ đi thi', jp: 'どきどき', ro: 'doki-doki', nghia: 'Tim đập thình thịch vì hồi hộp. Bài đọc xếp vào nhóm trạng thái.', nhom: 2,
    ve: P('M24 142c0-32 12-46 36-46s36 14 36 46z', '#fff') + P('M34 104c4 18 14 26 26 30 12-4 22-12 26-30l-12-8H46z', '#3d55b8') + P('M60 120l-9 10 9 4 9-4z', '#f0525f')
      + P('M16 66c0-26 18-42 44-42s44 16 44 42-18 40-44 40-44-14-44-40z', '#a86a47') + P('M22 74c2-14 14-18 24-10 6 5 10 8 14 8s8-3 14-8c10-8 22-4 24 10 0 20-16 32-38 32S22 94 22 74z', '#fff6e2', 'stroke-width="3"') + E(32, 84, 7, 6, '#5e3b2c', N) + E(88, 84, 7, 6, '#5e3b2c', N) + mat(44, 76, 72, 5) + P('M53 78l7-5 7 5-7 8z', '#ffb22e') + P('M38 56l10-5M82 56l-10-5') + P('M52 25q2-12 12-13-3 6 2 12')
      + `<g class="tim">${P('M100 34c-8-8-20 0-12 11l12 11 12-11c8-11-4-19-12-11z', '#f0525f')}</g>` },
  qua: { ten: 'Quạ mê đồ lấp lánh', jp: 'ピカピカ', ro: 'pika-pika', nghia: 'Sáng bóng, lấp lánh. Tả thứ nhìn thấy, không nghe thấy.', nhom: 2,
    ve: P('M20 142c0-34 14-46 40-46s40 12 40 46z', '#4a5196') + P('M18 62c0-26 18-42 42-42s42 16 42 42-18 44-42 44-42-18-42-44z', '#4a5196') + P('M44 22q2-12 12-16 0 8 6 12 6-8 14-6-6 4-6 12', '#4a5196')
      + C(42, 60, 13, '#fff') + C(80, 60, 13, '#fff') + `<g class="mat">${P('M44 51l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM80 51l3 6 6 3-6 3-3 6-3-6-6-3 6-3z', '#ffb22e', 'stroke-width="2"')}</g><g class="nham">${P('M34 60q8 6 16 0M72 60q8 6 16 0')}</g>`
      + P('M50 74q11-8 22 0 6 6 20 6-14 14-30 12-12-4-12-18z', '#7a7f99') + P('M52 80q16 4 36 1', 'none', 'stroke-width="3"') + ma(30, 96, 78) + `<g class="xu">${C(98, 116, 15, '#ffdf57')}${C(98, 116, 6)}${P('M98 90v-8M118 98l6-6M124 116h8M78 98l-6-6', 'none', 'stroke-width="3.5"')}</g>` },
  hau: { ten: 'Lửng công trường', jp: 'トントン', ro: 'ton-ton', nghia: 'Tiếng gõ búa cộc cộc.', nhom: 1,
    ve: P('M22 142c0-32 12-44 38-44s38 12 38 44z', '#6d5442') + P('M34 102l8 40M86 102l-8 40', 'none', 'stroke="#ffcb2e" stroke-width="9"') + P('M22 142c0-32 12-44 38-44s38 12 38 44') + C(26, 44, 10, '#6d5442') + C(94, 44, 10, '#6d5442')
      + P('M18 72c0-22 16-34 42-34s42 12 42 34-18 34-42 34-42-12-42-34z', '#b89270') + P('M24 72c4-10 20-8 28 4-4 12-24 10-28-4zM96 72c-4-10-20-8-28 4 4 12 24 10 28-4z', '#5e4636', N) + mat(42, 78, 74) + `<g ${N}>${C(42, 72, 1.8, '#fff')}${C(78, 72, 1.8, '#fff')}</g>` + E(60, 84, 7, 5, K, N) + P('M50 93q10 7 20 0')
      + P('M20 50c0-24 18-36 40-36s40 12 40 36z', '#ffcb2e') + P('M12 50h96v8H12z', '#ffcb2e') + P('M52 15v35M68 15v35', 'none', 'stroke-width="3.5"') + B(48, 32, 24, 14, '#fff', 3) + P('M54 39h12M60 34v10', 'none', 'stroke="#4aa36c" stroke-width="4"') }
};
const svgNV = (k, cl = '') => `<svg class="nv nv-${k} ${cl}" viewBox="-6 -2 134 144" aria-hidden="true">${G(NV[k].ve, 4.6)}</svg>`;

/* ---------- đoàn tàu: khung 780 x 270, đầu tàu quay phải ---------- */
function svgTau(cl = '') {
  const cho = [['ech', 44], ['qua', 150], ['nhim', 336], ['se', 442]];
  const banh = (x) => `<g class="banh" style="transform-origin:${x}px 232px">${C(x, 232, 20, '#dfe6f2')}${C(x, 232, 6, K, N)}${P(`M${x - 14} 232h28M${x} 218v28`, 'none', 'stroke-width="3.5"')}</g>`;
  const cua = (x) => `<g class="cua">${B(x, 64, 76, 142, '#4b5a8f', 4)}<g class="canh-t">${B(x, 64, 38, 142, '#ffcb2e', 4)}${B(x + 8, 78, 22, 54, '#c9f0f4', 5)}</g><g class="canh-p">${B(x + 38, 64, 38, 142, '#ffcb2e', 4)}${B(x + 46, 78, 22, 54, '#c9f0f4', 5)}</g></g>`;
  return `<svg class="tau ${cl}" viewBox="0 -44 780 300" aria-hidden="true"><defs>${cho.map(([k, x]) => `<clipPath id="ks-${k}${cl}"><rect x="${x}" y="66" width="92" height="82" rx="9"/></clipPath>`).join('')}<clipPath id="ks-lai${cl}"><path d="M650 66h58q10 0 13 10l14 72h-85z"/></clipPath></defs>
  ${G(
    P('M250 34l-34-40 44-28M250 34l34-40-24-28M196-34h130', 'none', 'class="can"') + B(222, 26, 60, 12, '#8d99b8', 4)
    + B(80, 24, 90, 16, '#c7d0e2', 5) + B(400, 24, 130, 16, '#c7d0e2', 5) + P('M430 24v16M460 24v16M490 24v16', 'none', 'stroke-width="3"')
    + P('M60 206h640v22H60z', '#5b668c') + B(94, 214, 150, 20, '#3f4a78', 6) + B(520, 214, 150, 20, '#3f4a78', 6) + B(330, 210, 110, 26, '#7683a8', 5)
    + P('M14 60q0-22 22-22h660q24 0 32 24l24 100q8 44-18 44H28q-14 0-14-14z', '#ffcb2e')
    + P('M14 156h738l6 24H14z', '#fff', N) + P('M14 160h738M14 178h743', 'none', 'stroke-width="4" stroke="#f0525f"') + P('M14 54q2-16 22-16h660q18 0 27 16z', '#fff', N)
    + cho.map(([k, x]) => `<g class="cho" data-nv="${k}" role="button" tabindex="-1">${B(x, 66, 92, 82, '#c9f0f4', 9)}<g clip-path="url(#ks-${k}${cl})"><g class="khach" transform="translate(${x - 1} 62) scale(.78)">${G(NV[k].ve, 5.4)}</g></g>${B(x, 66, 92, 82, 'none', 9)}${P(`M${x} 84h92`, 'none', 'stroke-width="3" opacity=".35"')}</g>`).join('')
    + cua(250) + cua(552)
    + `<g class="cho" data-nv="meo" role="button" tabindex="-1">${P('M650 66h58q10 0 13 10l14 72h-85z', '#c9f0f4')}<g clip-path="url(#ks-lai${cl})"><g class="khach" transform="translate(644 62) scale(.76)">${G(NV.meo.ve, 5.4)}</g></g>${P('M650 66h58q10 0 13 10l14 72h-85z')}</g>`
    + P('M14 60q0-22 22-22h660q24 0 32 24l24 100q8 44-18 44H28q-14 0-14-14z')
    + C(738, 186, 9, '#fff') + `<g class="den" ${N}>${P('M748 178l150-26v84l-150-36z', '#fff3a8', 'opacity=".55"')}</g>` + P('M752 204h20', 'none', 'stroke-width="9"') + P('M0 204h16', 'none', 'stroke-width="9"')
    + B(338, 42, 200, 20, K, 4) + T(438, 58, 15, '#ffdf57', 'ハン線', 'class="huong" font-family="M PLUS Rounded 1c" font-weight="800"')
    + banh(118) + banh(214) + banh(546) + banh(644))}</svg>`;
}

/* ---------- đồ vẽ phong cảnh ---------- */
const cay = (x, y, s = 1, f = '#6fbf73') => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-7 0l3-60h8l3 60z', '#a9744f')}${P('M0-150c26 0 40 18 36 36 18 8 18 40-6 42-8 12-52 12-60 0-24-2-24-34-6-42-4-18 10-36 36-36z', f)}${P('M-20-96q6-8 14-6M10-116q8-4 14 2', 'none', 'stroke-width="3.5"')}</g>`;
const thong = (x, y, s = 1, f = '#3f8f6b') => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-5 0v-24h10v24z', '#a9744f')}${P('M0-150l30 52H18l24 40H26l22 38H-48l22-38h-16l24-40h-12z', f)}</g>`;
const may = (x, y, s = 1, f = '#fff', c = '') => `<g class="may ${c}" transform="translate(${x} ${y}) scale(${s})">${P('M10 60c-22 0-24-30-4-32C6 6 40-2 52 16 66-4 104 2 104 28c24-2 26 32 2 32z', f)}</g>`;
const nui = (d, f, tuyet = '') => P(d, f) + (tuyet ? P(tuyet, '#fff') : '');
const cua_so = (x, y, w, h, f = '#c9f0f4') => B(x, y, w, h, f, 3, 'stroke-width="4"') + P(`M${x + w / 2} ${y}v${h}`, 'none', 'stroke-width="3"');
const san = (x, w, f = '#eef2f8', m = '#ffcb2e') => B(x, 700, w, 72, f, 4) + P(`M${x} 716h${w}`, 'none', `stroke="${m}" stroke-width="10" stroke-linecap="butt"`) + P(`M${x} 700h${w}`) + day(Math.floor(w / 130), i => P(`M${x + 65 + i * 130} 738v34`, 'none', 'stroke-width="3" opacity=".4"'));
const ghe = (x) => B(x, 660, 110, 12, '#6cc3d6', 5) + B(x, 632, 110, 14, '#6cc3d6', 5) + P(`M${x + 16} 672v28M${x + 94} 672v28`);
const xe_may = (x, y, m, nguoi) => `<g transform="translate(${x} ${y})">${C(14, 0, 11, '#fff')}${C(66, 0, 11, '#fff')}${P('M14-2l12-20h22l10-16 8 34H34z', m)}${P('M56-40h12', 'none')}${P('M26-24c0-20 6-32 16-32s12 10 10 24z', nguoi)}${C(44, -66, 12, '#ffe0c2')}${P('M31-66c0-18 26-18 26 0z', m)}</g>`;
const nha = (x, w, h, f, mai = '#f0525f', d = '#c9f0f4') => { const y = 700 - h; return B(x, y, w, h, f, 2) + P(`M${x - 16} ${y}l${w / 2 + 16}-${Math.min(70, w * .42)} ${w / 2 + 16} ${Math.min(70, w * .42)}z`, mai) + day(Math.max(1, Math.floor(w / 70)), i => cua_so(x + 18 + i * 66, y + 26, 34, 40, d)); };

const CANH = {
  /* 0. Hà Nội, sáng sớm */
  0: () => {
    const nhaong = [[30, 96, 300, '#ffe08a'], [126, 82, 372, '#9fd8cf'], [208, 104, 262, '#ffb7a1'], [312, 78, 404, '#fff3d6'], [390, 98, 320, '#8ec9ea'], [900, 92, 340, '#ffd36e'], [992, 84, 412, '#f7a58c'], [1076, 102, 280, '#b9e0a5'], [1178, 80, 366, '#fff3d6'], [1258, 104, 300, '#9fd8cf']];
    return nhaong.map(([x, w, h, f], n) => { const y = 700 - h, k = Math.floor((h - 90) / 82); return B(x, y, w, h, f, 2)
      + (n % 3 === 0 ? P(`M${x - 6} ${y}h${w + 12}l-10-20h-${w - 8}z`, '#f0525f') : n % 3 === 1 ? P(`M${x + 8} ${y}q${w / 2 - 8}-46 ${w - 16} 0z`, f) + C(x + w / 2, y - 8, 6, '#fff') : B(x + 14, y - 34, 34, 34, '#c7d0e2') + P(`M${x + w - 20} ${y}v-46M${x + w - 34} ${y - 36}h28M${x + w - 30} ${y - 26}h20`, 'none', 'stroke-width="3.5"'))
      + day(k, i => P(`M${x + 18} ${y + 74 + i * 82}v-34q${(w - 36) / 2}-22 ${w - 36} 0v34z`, i % 2 ? '#4f8f8a' : '#fff', 'stroke-width="4"') + P(`M${x + w / 2} ${y + 32 + i * 82}v42`, 'none', 'stroke-width="3"') + P(`M${x + 8} ${y + 74 + i * 82}h${w - 16}v14h-${w - 16}zM${x + 24} ${y + 74 + i * 82}v14M${x + w / 2} ${y + 74 + i * 82}v14M${x + w - 24} ${y + 74 + i * 82}v14`, '#fff', 'stroke-width="3"') + (i === n % 2 ? P(`M${x + w - 34} ${y + 72 + i * 82}q-4-16 6-18 10 2 6 18z`, '#6fbf73', 'stroke-width="3"') : ''))
      + P(`M${x + 6} 640h${w - 12}l8 22h-${w + 4}z`, n % 2 ? '#f0525f' : '#3d55b8', 'stroke-width="4"') + B(x + 16, 662, w - 32, 38, '#7c5a48', 2, 'stroke-width="4"'); }).join('')
      + P('M0 420c140 40 330 44 500 0s300 40 460 20 300-40 440-10M0 436c160 44 340 40 500 2s320 44 470 18 280-40 430-8', 'none', 'stroke-width="3"') + day(5, i => `<g class="chim">${P(`M${110 + i * 26} 434q-2-14 10-14 8 0 8 8l6 2-6 3q-2 8-18 1z`, '#4a5196', 'stroke-width="3"')}</g>`)
      + cay(846, 704, 1.5, '#7cc47a') + san(240, 920) + ghe(500) + `<g transform="translate(1040 726)">${C(0, 0, 26, '#fff')}${C(92, 0, 26, '#fff')}${P('M0 0l26-42h44L92 0M26-42l18 42h12l14-42M66-54h16M18-50h18')}${P('M74-46h50l-8 30H82z', '#e8b26b')}${C(80, -56, 9, '#ff9c9c')}${C(97, -62, 10, '#ffdf57')}${C(114, -55, 9, '#fff')}</g>`; },
  /* 1. Bài 1: khu phố thư mục đang xây */
  1: () => {
    const tm = (x, w, h, f) => { const y = 700 - h; return P(`M${x} 700V${y + 8}q0-8 8-8h${w * .34}l16 22h${w * .66 - 32}q8 0 8 8V700z`, f) + P(`M${x} ${y + 52}h${w}`, 'none', 'stroke-width="4"') + day(2, r => day(Math.floor(w / 58), i => B(x + 18 + i * 54, y + 72 + r * 62, 30, 36, r % 2 ? '#fff' : '#c9f0f4', 3, 'stroke-width="4"'))); };
    const cau = P('M330 700V130M366 700V130') + day(9, i => P(`M330 ${700 - i * 63}l36-63M366 ${700 - i * 63}l-36-63`, 'none', 'stroke-width="3.5"')) + P('M250 130h480l-20-22H366l-18-44-18 44h-80z', '#ffcb2e') + B(256, 130, 50, 40, '#8d99b8') + B(322, 128, 56, 46, '#f0525f') + `<g class="moc">${P('M450 130v130')}${P('M396 262h30l10 12h70v66H396z', '#ffb45e')}</g>`;
    return tm(40, 210, 250, '#ffd36e') + cau + tm(930, 190, 210, '#8ec9ea') + tm(1130, 230, 310, '#ffb7a1') + P('M1130 520h230M1130 600h230M1170 390v310M1250 390v310M1330 390v310', 'none', 'stroke="#a9744f" stroke-width="6"') + san(240, 920) + day(3, i => `<g transform="translate(${280 + i * 90 + (i > 1 ? 620 : 0)} 700)">${P('M-14 0h44M-8 0L4-44h8l12 44z', '#ff8b4a')}${P('M-3-16h22M0-28h15', 'none', 'stroke="#fff" stroke-width="6"')}</g>`) + `<g transform="translate(1140 772)">${P('M0 0v-58M150 0v-58')}${B(-12, -62, 174, 26, '#ffcb2e', 3)}${day(6, i => P(`M${-2 + i * 28}-38l14-22`, 'none', 'stroke-width="9" stroke-linecap="butt"'))}</g>`; },
  /* 2. Bài 2: tháp thư viện quấn giàn giáo */
  2: () => {
    const sach = ['#f0525f', '#ffcb2e', '#4aa36c', '#3d55b8', '#ff9c6e', '#6cc3d6'];
    return cay(90, 704, 1.3) + thong(230, 704, 1.4) + nha(300, 150, 120, '#fff3d6', '#3d55b8')
      + B(960, 250, 270, 450, '#fff3d6', 4) + P('M940 250q155-120 310 0z', '#4aa36c') + C(1095, 214, 20, '#fff') + P('M1095 214v-12M1095 214l8 6', 'none', 'stroke-width="3.5"')
      + day(4, r => B(984, 280 + r * 98, 222, 74, '#7c5a48', 3) + day(9, i => B(990 + i * 23.6, 292 + r * 98 + (i * 7 + r * 5) % 14, 21, 60 - (i * 7 + r * 5) % 14, sach[(i + r * 2) % 6], 2, 'stroke-width="3"')))
      + P('M920 700V190M1000 700V190M1190 700V190M1270 700V190M904 330h382M904 450h382M904 570h382M920 330l80 120M1270 330l-80 120M920 570l80-120M1270 570l-80-120', 'none', 'stroke="#a9744f" stroke-width="7"') + B(904, 442, 382, 12, '#e8b26b') + B(904, 562, 382, 12, '#e8b26b')
      + `<g class="lac" style="transform-origin:420px 90px"><g transform="translate(-280 0)">${P('M700 90v96')}${P('M668 330l-46 76', 'none', 'stroke-width="24"')}${P('M668 330l-46 76', 'none', 'stroke="#f0525f" stroke-width="13"')}${C(706, 262, 74, '#c9f0f4')}${C(706, 262, 56)}${P('M672 240q12-22 34-24', 'none', 'stroke="#fff" stroke-width="7"')}</g></g>` + P('M370 90h630M1000 90v110M1000 90l-90 0M940 90l60 60', 'none', 'stroke-width="9"') + san(240, 920) + ghe(620) + cay(1350, 704, 1.2, '#93d37c'); },
  /* 3. Bài 3: thị trấn mưa ざあざあ */
  3: () => {
    const tu = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-50 0c-10-30 10-50 24-46 8-20 44-20 52 0 16-4 32 16 24 46z', '#4aa36c')}${[[-24, -34], [4, -52], [28, -30], [2, -20]].map(([a, b]) => day(5, i => C(a + 9 * Math.cos(i * 1.257), b + 9 * Math.sin(i * 1.257), 7, f, 'stroke-width="2.5"')) + C(a, b, 4, '#fff', N)).join('')}</g>`;
    const o = (x, y, f, k) => `<g transform="translate(${x} ${y})"><g transform="translate(-60 -20) scale(.9)">${G(NV[k].ve, 5)}</g>${P('M46 40V-70M46 40q0 12 12 12', 'none')}${P('M-40-66c4-50 60-66 86-66s82 16 86 66q-14-14-28 0-14-14-29 0-15-14-29 0-14-14-29 0-14-14-28 0-14-14-29 0z', f)}${P('M46-132v-12', 'none')}</g>`;
    return may(40, 40, 2.2, '#c3cfdf', 'xam') + may(420, 10, 2.8, '#aebdd2', 'xam') + may(900, 50, 2.4, '#c3cfdf', 'xam') + nha(60, 190, 180, '#fff3d6', '#56709c') + nha(290, 150, 130, '#ffd0c0', '#56709c') + nha(960, 160, 150, '#d8efe4', '#56709c') + nha(1150, 200, 220, '#fff3d6', '#56709c')
      + tu(130, 706, 1, '#8ea6ff') + tu(250, 706, .8, '#ff9cc0') + tu(370, 706, 1, '#8fd6ff') + tu(1130, 706, .85, '#8ea6ff') + tu(1290, 706, 1.05, '#8fd6ff') + san(240, 920, '#e3e9f2') + ghe(500)
      + o(1060, 610, '#f0525f', 'ech') + `<g class="gon">${E(620, 712, 26, 4, 'none', 'stroke="#fff" stroke-width="3"')}${E(760, 714, 18, 3, 'none', 'stroke="#fff" stroke-width="3"')}${E(1200, 736, 34, 5, 'none', 'stroke="#fff" stroke-width="3"')}${E(210, 738, 30, 5, 'none', 'stroke="#fff" stroke-width="3"')}</g>`; },
  /* 4. Bài 4: cầu sắt, đoàn quay phóng sự */
  4: () => B(0, 610, 1400, 100, '#7fcbe6', 0, N) + P('M40 640q20-10 40 0t40 0M320 664q20-10 40 0t40 0M1040 646q20-10 40 0t40 0M1260 676q20-10 40 0t40 0M180 690q20-10 40 0t40 0', 'none', 'stroke="#fff" stroke-width="4"')
      + day(6, i => P(`M${60 + i * 256} 560h30v130h-30z`, '#c7b8a4')) + B(-10, 540, 1420, 26, '#a9552f', 2) + day(6, i => { const x = -40 + i * 256; return P(`M${x} 540l60-150 68-46 68 46 60 150M${x + 60} 390h136M${x + 60} 390v150M${x + 128} 344v196M${x + 196} 390v150M${x + 60} 390l68 150 68-150`, 'none', `stroke="#c9663a" stroke-width="10"`) + P(`M${x} 540l60-150 68-46 68 46 60 150`, 'none', 'stroke-width="3" transform="translate(0 -6)"'); })
      + `<g class="xe1">${xe_may(120, 526, '#f0525f', '#6cc3d6')}${xe_may(260, 526, '#ffcb2e', '#fff')}</g><g class="xe2">${xe_may(1020, 526, '#4aa36c', '#ffb7a1')}${xe_may(1190, 526, '#3d55b8', '#ffdf57')}</g>`
      + san(240, 920) + `<g transform="translate(1010 700)">${P('M40-80L8 0M40-80L76 0M40-80V0')}${B(0, -128, 84, 48, '#4b5a8f', 6)}${C(14, -140, 14, '#8d99b8')}${C(48, -144, 17, '#8d99b8')}${P('M84-116l26-10v30l-26-8z', '#8d99b8')}${C(16, -104, 5, '#f0525f')}</g><g transform="translate(1086 584) scale(.86)">${G(NV.se.ve, 5)}</g><g transform="translate(330 584) scale(.86)">${G(NV.nhim.ve, 5)}</g>` + cay(1330, 706, 1.1, '#93d37c') + cay(60, 706, 1.2, '#93d37c'),
  /* 5. Bài 5: biển hoàng hôn, hải đăng lăng kính */
  5: () => `<g class="mat-troi">${C(520, 590, 130, '#ffef9e')}</g>` + B(0, 590, 1400, 120, '#3fa9b8', 0, N) + P('M0 590h1400') + P('M430 612h180M460 634h120M480 656h80', 'none', 'stroke="#ffef9e" stroke-width="8"') + P('M80 630q20-10 40 0t40 0M700 640q20-10 40 0t40 0M240 672q20-10 40 0t40 0M860 620q20-10 40 0t40 0', 'none', 'stroke="#fff" stroke-width="4"')
      + `<defs>${['#ff6f7d', '#ffb22e', '#fff27a', '#7be0b0', '#7ac8ff'].map((f, i) => `<linearGradient id="tia${i}" gradientUnits="userSpaceOnUse" x1="1100" y1="0" x2="-60" y2="0"><stop offset=".45" stop-color="${f}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></linearGradient>`).join('')}</defs><g class="tia">${['#ff6f7d', '#ffb22e', '#fff27a', '#7be0b0', '#7ac8ff'].map((f, i) => P(`M1100 262L-60 ${60 + i * 96}v64L1100 274z`, `url(#tia${i})`, `${N} opacity=".66" style="--i:${i}"`)).join('')}</g>`
      + `<g class="thuyen">${P('M200 612h110l-20 30h-70z', '#f0525f')}${P('M252 612v-86l50 74h-50M246 612v-66l-36 54h36', '#fff')}</g>`
      + P('M930 706c20-50 60-66 100-70h150c60 0 110 26 130 70z', '#8b7a6b') + P('M1060 640l18-300h64l18 300z', '#fff') + P('M1066 552l6-86h76l6 86zM1076 380l3-40h62l3 40z', '#f0525f') + B(1064, 320, 92, 22, '#4b5a8f') + B(1080, 226, 60, 94, '#ffef9e', 2) + P('M1110 236l24 66h-48z', '#c9f0f4') + P('M1070 226q40-62 80 0z', '#f0525f') + P('M1110 194v-22') + B(1098, 600, 24, 40, '#4b5a8f', 10)
      + san(240, 920, '#ffe9d6') + ghe(780) + `<g class="hau">${P('M320 180q14-16 28 0 14-16 28 0M400 230q10-12 20 0 10-12 20 0M640 130q12-14 24 0 12-14 24 0', 'none')}</g>`,
  /* 6. Bài 6: phố đêm biển hiệu katakana */
  6: () => {
    const toa = [[10, 130, 400, '#34407f'], [150, 110, 300, '#2b3570'], [270, 150, 470, '#3b478c'], [900, 120, 440, '#2f3a78'], [1030, 150, 330, '#3b478c'], [1190, 110, 500, '#2b3570'], [1306, 110, 280, '#34407f']];
    const bien = (x, y, f, chu, m = K) => { const h = [...chu].length * 33 + 22; return `<g class="neon" style="--n:${f}">${B(x, y, 48, h, f, 8)}${doc(x + 24, y + 37, 30, m, chu)}</g>`; };
    return toa.map(([x, w, h, f], n) => B(x, 700 - h, w, h, f, 2) + day(Math.floor((h - 40) / 52), r => day(Math.floor((w - 14) / 34), i => B(x + 14 + i * 34, 724 - h + r * 52, 20, 28, (i * 5 + r * 3 + n) % 4 ? '#ffe27a' : '#55639f', 2, 'stroke-width="3"')))).join('')
      + bien(118, 330, '#ff7f8c', 'アサイン') + bien(400, 262, '#7be0d0', 'バグ改修') + bien(884, 296, '#ffcb2e', 'ランニングコスト') + bien(1160, 330, '#8fd6ff', '仕様書') + bien(1290, 380, '#ff9c6e', '結合テスト')
      + san(240, 920, '#c9d3ea') + `<g transform="translate(1050 540)">${B(0, 0, 92, 160, '#f0525f', 6)}${B(10, 12, 72, 74, '#fff', 4)}${day(2, r => day(4, i => B(16 + i * 16, 20 + r * 32, 11, 24, ['#6cc3d6', '#ffcb2e', '#4aa36c', '#ff9c6e'][(i + r) % 4], 3, 'stroke-width="2.5"')))}${B(10, 122, 50, 22, K, 3)}${C(74, 104, 5, '#ffdf57')}</g>` + `<g transform="translate(290 586) scale(.86)">${G(NV.nhim.ve, 5)}</g>`; },
  /* 7. Ga cuối: về nhà */
  7: () => C(1120, 170, 74, '#fff3b8') + C(1096, 156, 10, '#f3dc84', N) + C(1140, 196, 14, '#f3dc84', N) + P('M-20 706c80-160 260-210 420-120 120 60 200 90 320 60 200-60 380-180 700-20v80z', '#2f6f6a') + P('M-20 706c80-160 260-210 420-120 120 60 200 90 320 60 200-60 380-180 700-20')
      + `<g transform="translate(130 -98)">${nha(0, 210, 120, '#fff3d6', '#f0525f', '#ffdf57')}${B(84, 640, 40, 60, '#7c5a48', 3)}${P('M160 548v-40h26v56', '#8d99b8')}<g class="khoi">${P('M173 494q-14-16 0-30t0-30', 'none', 'stroke="#fff" stroke-width="6" opacity=".7"')}</g></g>` + thong(420, 652, 1.1, '#24605f') + thong(1010, 650, 1.2, '#24605f') + thong(1290, 640, 1.4, '#24605f') + thong(60, 650, 1, '#24605f')
      + P('M' + day(57, i => `${i ? 'L' : ''}${-20 + i * 25.6} ${(492 + 22 * Math.sin((i * 25.6 - 80) / 128 * 1.9)).toFixed(1)}`), 'none', 'stroke-width="4"') + day(11, i => { const x = 60 + i * 128, y = 498 + 22 * Math.sin(i * 1.9); return `<g class="den-long" style="--i:${i}">${P(`M${x} ${y - 6}v10`)}${B(x - 10, y + 4, 20, 7, K, 2)}${E(x, y + 32, 21, 25, i % 2 ? '#ff7f6e' : '#ffcb2e')}${P(`M${x - 19} ${y + 24}h38M${x - 19} ${y + 40}h38`, 'none', 'stroke-width="2.5"')}</g>`; })
      + san(240, 920, '#c9d3ea') + `<g transform="translate(290 586) scale(.86)">${G(NV.cu.ve, 5)}</g><g transform="translate(1040 586) scale(.86)">${G(NV.meo.ve, 5)}</g>`
};
const svgCanh = (i) => `<svg class="canh" viewBox="0 0 1400 900" aria-hidden="true">${G(CANH[i]())}</svg>`;

const TENGA = [["はじめまして", "Giới thiệu", "gioi-thieu.html"], ["ファイル", "Bài 1", "bai-1.html"], ["さがす", "Bài 2", "bai-2.html"], ["ざあざあ", "Bài 3", "bai-3.html"], ["みんな", "Bài 4", "bai-4.html"], ["ひかり", "Bài 5", "bai-5.html"], ["ことば", "Bài 6", "bai-6.html"], ["ただいま", "Tổng kết", "tong-ket.html"]];
const GAMAU = ["#f0525f", "#ff9c3f", "#4aa36c", "#4f7fe0", "#1f95a8", "#e8703b", "#4a5196", "#2f8f7a"];
/* ---------- con tem của từng ga: khung 200 ---------- */
const TEM = {
  0: ['はじめまして', 'GIỚI THIỆU', P('M60 128V84l18-20 18 20v44M96 128V70l18-20 18 20v58M50 128h100') + P('M70 100h14M108 88h14M108 106h14')],
  3: ['ざあざあ', 'BÀI 3', P('M100 60v60q0 12-12 12') + P('M54 96c2-28 26-42 46-42s44 14 46 42q-12-10-23 0-12-10-23 0-12-10-23 0-11-10-23 0z') + P('M60 116l-6 14M78 110l-6 14M128 110l-6 14M146 116l-6 14')],
  4: ['みんな', 'BÀI 4', P('M46 126h108M54 126l18-44 28-20 28 20 18 44M72 82h56M100 62v64M72 82l28 44 28-44')],
  5: ['ひかり', 'BÀI 5', P('M100 56l30 66H70zM44 92l40 0M118 92l40-20M121 100l38-4M125 110l34 12')],
  6: ['ことば', 'BÀI 6', P('M58 130V70h30v60M88 130V54h28v76M116 130V84h26v46M48 130h104M66 84h12M66 100h12M96 70h12M96 88h12M96 106h12M124 100h10')],
  7: ['ただいま', 'TỔNG KẾT', P('M62 128V92l38-30 38 30v36zM90 128v-22h20v22M52 98l48-38 48 38')]
};
const svgTem = (i, mau) => { const [jp, vi, h] = TEM[i]; return `<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="${mau}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${C(100, 100, 92)}${C(100, 100, 82, 'none', 'stroke-width="2.5"')}${h}</g><g fill="${mau}" font-family="Dela Gothic One, sans-serif" text-anchor="middle"><text x="100" y="${jp.length > 4 ? 44 : 46}" font-size="${jp.length > 4 ? 15 : 20}">${jp}</text><text x="100" y="158" font-size="17">${vi}</text><text x="100" y="175" font-size="13">ハン線</text></g></svg>`; };

/* thay mọi chỗ trống data-nv-ve / data-canh / data-tau bằng tranh */
document.querySelectorAll('[data-ve]').forEach(e => { e.innerHTML = svgNV(e.dataset.ve) + e.innerHTML; });
/* tranh đầu trang: cắt một góc phong cảnh, đứng yên */
const RAY = (a, b) => B(a, 764, b, 40, '#b9b2ac', 0) + P(`M${a} 770h${b}`, 'none', 'stroke-width="3"') + day(Math.ceil(b / 62), i => B(a + i * 62, 782, 26, 14, '#8a6a55', 0, N));
document.querySelectorAll('[data-tranh]').forEach(e => { e.innerHTML = `<svg class="tranh" viewBox="${e.dataset.khung}" role="presentation">${B(-100, 0, 1600, 900, e.dataset.troi, 0, N)}${G(B(-100, 700, 1600, 220, '#b9dd9c', 0) + CANH[+e.dataset.tranh]())}</svg>`; });
{ const e = document.querySelector('#biaTranh'); if (e) e.innerHTML = `<svg viewBox="0 236 2800 574" preserveAspectRatio="xMidYMax slice">${B(-4000, -1500, 12000, 2400, '#ffe9d2', 0, N)}${G(B(-4000, 700, 12000, 220, '#b9dd9c', 0) + san(-4000, 12000) + `<g class="canh">${[[-2800, 1], [-1400, 3], [0, 0], [1400, 7], [2800, 1]].map(([x, c]) => `<g transform="translate(${x} 0)">${CANH[c]().replace(san(240, 920), '').replace(san(240, 920, '#c9d3ea'), '').replace(G(NV.cu.ve, 5), '').replace(G(NV.meo.ve, 5), '').replace(/<g transform="translate\(1040 726\)">.*?<\/g>/, '').replace(/<path d="M0 420c.*?\/>/, '').replace(/<g class="chim">.*?<\/g>/g, '')}</g>`).join('')}</g>` + RAY(-4000, 12000))}<g class="bia-tau"><g transform="translate(1016 546) scale(.84)">${svgTau('bia').replace('<svg class="tau bia" viewBox="0 -44 780 300" aria-hidden="true">', '').replace(/<\/svg>$/, '')}</g></g></svg>`; }
document.querySelectorAll('[data-canh]').forEach(e => { e.insertAdjacentHTML('afterbegin', svgCanh(+e.dataset.canh)); });
document.querySelectorAll('[data-tau]').forEach((e, i) => { e.insertAdjacentHTML('beforeend', svgTau('t' + i)); });
