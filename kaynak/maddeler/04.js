// 4. yasa: masada iki balon. Sol balon büyüdükçe konuşanı ezer, sırlar karşı tarafın defterine geçer.
{
  const al = s => document.querySelector('#m4 ' + s), cubuk = al('#m4-ses');
  // ad, açıklama, sol balon [x, y, en, boy, uç x, uç y], sağ balon, sol gövde [kay, y ölçek], sağ gövde kayması, sırlar [x, y, ölçek] x3
  const DURUM = [
    ['Hiç konuşmadın.', 'Ne istediğini bilmiyor, sen de söylemiyorsun. Birazdan saatine bakıp kalkacak.', [150, 150, 0, 0, 190, 180], [494, 8, 172, 150, 566, 172], [0, 1], [10, 0], null],
    ['Söyledin ve sustun.', 'Boşluğu o doldurdu. Anahtarını, inebileceği fiyatı ve ne kadar acelesi olduğunu kendi ağzıyla anlatıyor.', [104, 50, 156, 88, 186, 170], [372, 8, 330, 140, 560, 170], [0, 1], [-26, 6], null],
    ['Sırayla konuşuyorsunuz.', 'Dengeli bir sohbet. İkiniz de biraz veriyor, biraz alıyorsunuz. Kimse kimseyi ezmiyor.', [42, 26, 276, 116, 184, 170], [410, 26, 276, 116, 562, 170], [0, 1], [0, 0], null],
    ['Sözü bırakmıyorsun.', 'Balon başına bastırmaya başladı. Anahtarı ağzından kaçırdın, karşındaki sessizce not alıyor.', [16, 4, 420, 204, 186, 228], null, [30, .93], [-8, 0], [[506, 400, 1], [136, 86, 1.5], [300, 86, 1.5]]],
    ['Söz seni ezdi.', 'Söylemediğin bir şey kalmadı. Anahtarın, son fiyatın ve takvimin artık onun önünde.', [8, 0, 432, 356, 236, 388], null, [150, .5], [0, 0], [[446, 388, 1.15], [526, 392, 1.1], [486, 338, 1.1]]],
  ];
  const govde = (x, y, w, h, tx, ty) => {
    if (w < 8 || h < 8) return '';
    const r = Math.min(46, h / 2.1), b = Math.max(x + r + 4, Math.min(x + w - r - 44, tx - 18));
    return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${b + 40}L${tx} ${ty}L${b} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  };
  // balonun içindeki yazı satırları, bos: resimlere ayrılan yükseklik
  const satir = (x, y, w, h, bos) => {
    let d = ''; const son = [.96, .8, 1, .66, .9, .74, 1, .84, .58, .92];
    for (let k = 0, sy = y + 34 + bos; sy < y + h - 20; sy += 28, k++) d += `M${x + 34} ${sy}H${x + 34 + (w - 68) * son[k % 10]}`;
    return w < 60 ? '' : d;
  };
  const yaz = (kutu, o, bos, cizgi) => {
    const [g, b, y] = al(kutu).children, d = govde(...o);
    b.setAttribute('d', d); g.setAttribute('d', d); g.setAttribute('transform', 'translate(8 9)');
    y.setAttribute('d', cizgi ? satir(...o.slice(0, 4), bos) : '');
  };
  const GOZ = 'm4-g1 m4-g2'.split(' '), sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let sol = null, sag = null, iz = 0;
  const ciz = () => {
    const n = +cubuk.value, [ad, soz, bs, bg, gv, sk, sir] = DURUM[n];
    const goster = (s, v) => { al('#' + s).style.display = v ? '' : 'none'; };
    goster('m4-el0', n === 0); goster('m4-el1', n === 1 || n === 2); goster('m4-el3', n === 3); goster('m4-el4', n === 4);
    goster('m4-sol', n < 4); goster('m4-ezik', n === 4); goster('m4-pat', n === 4);
    goster('m4-yazan', n > 2); goster('m4-ceneli', n < 3);
    goster('m4-isaret', n === 0); goster('m4-onun', n === 1); goster('m4-benim', n > 2);
    goster('m4-bsag', bg);
    al('#m4-sol').style.transform = `translate(0, ${gv[0]}px)`;
    al('#m4-sag').style.transform = `translate(${sk[0]}px, ${sk[1]}px)`;
    al('#m4-ag').setAttribute('d', ['M178 286H204', 'M174 280Q190 294 206 280', 'M178 278H204Q200 296 191 296T178 278Z', 'M172 272H210Q208 302 191 302T172 272Z', 'M178 286H204'][n]);
    al('#m4-as').setAttribute('d', ['M550 284Q564 274 578 284', 'M550 276H580Q576 296 565 296T550 276Z', 'M550 277H578Q574 292 564 292T550 277Z', 'M552 282H576', 'M548 278Q564 296 582 278'][n]);
    GOZ.forEach(g => al('#' + g).setAttribute('cy', n === 3 ? 240 : 246));
    [1, 2].forEach(k => al('#m4-gs' + k).setAttribute('cy', n > 2 ? 248 : 243));
    if (sir) sir.forEach(([x, y, o], k) => { al('#m4-s' + (k + 1)).style.transform = `translate(${x}px, ${y}px) scale(${o})`; });
    // balonlar eski ölçüsünden yenisine büyür
    const a = sol || bs, c = sag || bg || DURUM[2][3], hb = bg || c, t0 = performance.now(), no = ++iz;
    const adim = t => {
      if (no !== iz) return;
      const p = sakin || !sol ? 1 : Math.min(1, (t - t0) / 420), e = p * (2 - p), kar = (u, v) => u.map((q, k) => q + (v[k] - q) * e);
      const s = kar(a, bs), g = kar(c, hb);
      yaz('#m4-bsol', s, n === 3 ? 122 : 0, true); if (bg) yaz('#m4-bsag', g, 0, n === 2);
      if (p < 1) requestAnimationFrame(adim); else { sol = bs; sag = hb; }
    };
    adim(t0);
    const b = document.createElement('b'); b.textContent = ad;
    al('#m4-durum').replaceChildren(b, ' ' + soz);
    cubuk.setAttribute('aria-valuetext', ad);
  };
  ciz();
  if (!sakin) ['sol', 'sag', 's1', 's2', 's3'].forEach(s => { al('#m4-' + s).style.transition = 'transform .5s ease-in-out'; });
  cubuk.addEventListener('input', ciz);
}
