// 47. yasa: İkaros yükseldikçe önce hedefe varır, sonra balmumu erir ve düşer.
{
  const kok = document.querySelector('#m47'), cubuk = kok.querySelector('#m47-yuksek'), kutu = kok.querySelector('#m47-durum');
  const ikaros = kok.querySelector('#m47-ikaros'), damla = kok.querySelector('#m47-damla');
  // x, y, dönüş
  const YER = [[238, 440, 6], [242, 418, 6], [248, 386, 8], [256, 338, 10], [292, 284, 10], [442, 236, 0], [464, 236, 0], [380, 196, -10], [312, 168, -14], [236, 300, 158], [226, 414, 172]];
  const DUSEN = [0, 0, 0, 0, 0, 0, 0, 1, 3, 8, 8];
  const DURUM = [
    ['Kanadın ıslanıyor.', 'Su tüyleri ağırlaştırdı. Bu yasa sana alçaktan uç demiyor.'],
    ['Az kaldı.', 'Kıyı göründü. Gözün bayrakta olsun, güneşte değil.'],
    ['Vardın.', 'Yola bunun için çıkmıştın. Ayağını yere bas, kanadını çöz.'],
    ['Balmumu damlıyor.', 'Kıyı geride kaldı. Rüzgâr hâlâ güzel, sen de bunu iyiye yoruyorsun.'],
    ['Tüy kalmadı.', 'Seni buraya çıkaran kanat dağıldı. Kıyıya iki kulaç vardı.'],
  ];
  const ciz = () => {
    const n = +cubuk.value, s = n < 3 ? 0 : n < 5 ? 1 : n < 7 ? 2 : n < 9 ? 3 : 4, [x, y, a] = YER[n];
    ikaros.setAttribute('transform', `translate(${x} ${y}) rotate(${a})`);
    damla.setAttribute('transform', `translate(${x} ${y})`);
    kok.querySelectorAll('[data-tuy]').forEach(p => { if (7 - p.dataset.tuy < DUSEN[n]) p.setAttribute('display', 'none'); else p.removeAttribute('display'); });
    kok.querySelectorAll('[data-kisa]').forEach(p => { if (n > 8) p.setAttribute('display', 'none'); else p.removeAttribute('display'); });
    kok.querySelectorAll('.sahne [data-s]').forEach(p => {
      if (p.dataset.s.split(' ').includes(String(s))) p.removeAttribute('display'); else p.setAttribute('display', 'none');
    });
    const b = document.createElement('b'); b.textContent = DURUM[s][0];
    kutu.replaceChildren(b, ' ' + DURUM[s][1]);
    cubuk.setAttribute('aria-valuetext', `${n} / 10: ${DURUM[s][0]}`);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
