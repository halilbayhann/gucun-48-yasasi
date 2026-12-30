// 18. yasa: avlunun duvarı. Alçakken yemek ve mektup geçer, yükselince ışık da insanlar da dışarıda kalır.
{
  const al = s => document.querySelector('#m18 ' + s), cubuk = al('#m18-duvar');
  // sınır, başlık, metin, sahne: komşu [x, kol], postacı [x, kol], keçi x, çiçek, kafa açısı
  const DURUM = [
    [12, 'Herkes içeride.', 'Komşu anlatıyor, postacı soruyor, keçi çiçeği yiyor. Kendine ayırdığın bir karış yer yok.',
      { komsu: [204, 0], posta: [592, 0], keci: 396, cicek: 0, kafa: -4 }],
    [35, 'Göz hizasında.', 'Keçi dışarıda kaldı. Yemek de mektup da duvarın üstünden geliyor. Güneş masana kadar iniyor.',
      { komsu: [140, 1], posta: [602, 1], keci: 66, cicek: 1, kafa: -2 }],
    [72, 'Sesler boğuk.', 'Komşu bir şey söylüyor, sözü seçilmiyor. Postacı kapıyı arıyor. Çiçek ışığa doğru eğildi.',
      { komsu: [74, 0], posta: [664, 0], keci: null, cicek: 2, kafa: -16 }],
    [101, 'Kale tamam.', 'Kimse giremez. Yemek de haber de giremez. Duvarın dibine neler bırakıldığını göremiyorsun.',
      { komsu: null, posta: null, keci: null, cicek: 3, kafa: 14 }],
  ];
  const ara = (p, a, b, c, d) => c + (p - a) / (b - a) * (d - c);
  const boy = p => p < 12 ? 0 : p < 35 ? ara(p, 12, 35, 56, 104) : p < 72 ? ara(p, 35, 72, 150, 270) : ara(p, 72, 100, 300, 384);
  const kol = (g, n) => g.querySelectorAll('[data-e]').forEach(k => { k.style.opacity = +k.dataset.e === n ? 1 : 0; });
  const kisi = (id, d) => {
    const g = al(id); g.style.opacity = d ? 1 : 0;
    if (d) { g.setAttribute('transform', `translate(${d[0]} 572)`); kol(g, d[1]); }
  };
  const ciz = () => {
    const p = +cubuk.value, d = DURUM.find(x => p < x[0]), s = d[3], h = boy(p), y = 500 - h, var_ = h > 0;
    const k = al('#m18-kesr'); k.setAttribute('y', var_ ? y : 584); k.setAttribute('height', var_ ? 584 - y : 0);
    al('#m18-karanlik').style.opacity = Math.max(0, Math.min(.74, (p - 30) / 62 * .74)).toFixed(3);
    ['#m18-mazgal1', '#m18-mazgal2'].forEach(m => { const g = al(m); g.style.opacity = h > 140 ? 1 : 0; g.setAttribute('transform', `translate(0 ${y})`); });
    al('#m18-mum').style.opacity = p >= 72 ? 1 : 0;
    al('#m18-dip').style.opacity = p >= 72 ? 1 : 0;
    kisi('#m18-komsu', s.komsu); kisi('#m18-posta', s.posta);
    const keci = al('#m18-keci'); keci.style.opacity = s.keci === null ? 0 : 1;
    if (s.keci !== null) keci.setAttribute('transform', `translate(${s.keci} 592)`);
    al('#m18-cicek').querySelectorAll('[data-c]').forEach(c => { c.style.opacity = +c.dataset.c === s.cicek ? 1 : 0; });
    al('#m18-kafa').setAttribute('transform', `rotate(${s.kafa} 304 398)`);
    const kus = al('#m18-kus'); kus.style.opacity = var_ ? 1 : 0; kus.setAttribute('transform', `translate(${p < 35 ? 404 : p < 72 ? 536 : 204} ${y - (h > 140 ? 26 : 0)})`);
    kus.querySelectorAll('[data-k]').forEach(c => { c.style.opacity = +c.dataset.k === (p < 72 ? 0 : 1) ? 1 : 0; });
    const kutu = al('#m18-durum');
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
