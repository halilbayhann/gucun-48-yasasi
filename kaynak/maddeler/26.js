// 26. yasa: suç çubuğu. Leke eldivenden ipe, ipten kuklaya iner, sonra aynı yoldan büyüyerek geri tırmanır.
{
  const al = s => document.querySelector('#m26 ' + s), hepsi = s => [...document.querySelectorAll('#m26 ' + s)], cubuk = al('#m26-cubuk');
  const DURUM = [
    [13, 'Suç sende.', 'Eldiveninde küçük bir leke var ve herkes görüyor. Utandırır ama yıkanır, çabuk da unutulur.'],
    [42, 'Leke ipten iniyor.', 'İşi başkasına bıraktın. İpleri hâlâ sen tutuyorsun ama gözler yavaş yavaş aşağı kayıyor.'],
    [66, 'Ellerin bembeyaz.', 'Bütün gözler kuklada. Kirli işi o yapmış görünüyor ve kimse yukarı bakmıyor. Şimdilik.'],
    [90, 'Biri ipleri fark etti.', 'Leke geldiği yoldan geri tırmanıyor. Bakışlar da onunla birlikte yükseliyor.'],
    [101, 'Leke büyüyerek döndü.', 'Artık iki suçun var: yaptığın iş ve onu başkasına yıkman.'],
  ];
  const bebekler = hepsi('#m26-gozler g:last-child circle').map(e => [e, +e.getAttribute('cx'), +e.getAttribute('cy'), +e.getAttribute('r')]);
  // yolun a–b arası (yüzde) boyanır
  const boya = (e, a, b) => {
    e.style.opacity = b - a > .5 ? 1 : 0;
    e.setAttribute('stroke-dasharray', Math.max(.1, b - a) + ' 400');
    e.setAttribute('stroke-dashoffset', -a);
  };
  const ciz = () => {
    const p = +cubuk.value, oran = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    al('#m26-leke').setAttribute('transform', `translate(360 178) scale(${1 - oran(8, 40)}) translate(-360 -178)`);
    const iniyor = p <= 50;
    hepsi('#m26-ipler path').forEach(e => iniyor ? boya(e, 100 * oran(20, 48), 100 * oran(6, 34)) : boya(e, 100 - 100 * oran(58, 80), 100));
    al('#m26-avuc').style.opacity = oran(33, 44);
    hepsi('#m26-kollar path').forEach(e => boya(e, 0, 48 * oran(40, 50) + 52 * oran(52, 90)));
    hepsi('.m26-dolgu').forEach(e => e.setAttribute('transform', `translate(0 ${236 - 226 * oran(74, 100)})`));
    const isik = 128 + 276 * (iniyor ? oran(4, 44) : 1 - oran(60, 98));
    al('#m26-isik').setAttribute('cy', isik);
    bebekler.forEach(([e, x, y, r]) => {
      const dx = 360 - x, dy = isik - y, u = Math.hypot(dx, dy) || 1;
      e.setAttribute('cx', x + dx / u * r * .95); e.setAttribute('cy', y + dy / u * r * .95);
    });
    al('#m26-agiz').setAttribute('d', p < 30 ? 'M348 371C354 375 366 375 372 371' : 'M348 375C354 367 366 367 372 375');
    const d = DURUM.find(x => p < x[0]), kutu = al('#m26-durum');
    if (kutu.dataset.d !== d[1]) {
      kutu.dataset.d = d[1];
      const b = document.createElement('b'); b.textContent = d[1];
      kutu.replaceChildren(b, ' ' + d[2]);
    }
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
