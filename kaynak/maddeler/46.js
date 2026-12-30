// 46. yasa: büst parladıkça çatlaklar kapanır, insanlar önce yaklaşır, sonra uzaklaşır.
{
  const kok = document.querySelector('#m46'), cubuk = kok.querySelector('#m46-parlak'), kutu = kok.querySelector('#m46-durum');
  const catlaklar = [...kok.querySelectorAll('#m46-catlak path')], isik = kok.querySelector('#m46-isik'), cizgi = kok.querySelector('#m46-cizgi');
  const KALAN = [8, 8, 7, 6, 4, 3, 2, 1, 0, 0, 0];
  const karis = (a, b, o) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * o)).join(',') + ')';
  const DURUM = [
    ['Kimse durmuyor.', 'Heykel dökülüyor, insanlar başka yere bakıyor. Bu yasa sana bakımsız kal demiyor.'],
    ['Yaklaştılar.', 'Çatlağı gören elini uzattı, bir başkası dirseğini dayadı. Çiçek de orada tuttu.'],
    ['Çekiç arıyorlar.', 'Alkış sürüyor, gülümsemeler de. Ama herkes iki adım geri çekildi ve ellerini arkasına aldı.'],
  ];
  const ciz = () => {
    const n = +cubuk.value, s = n < 4 ? 0 : n < 8 ? 1 : 2, o = n / 10;
    const a = karis([178, 180, 172], [255, 210, 74], o), g = karis([126, 130, 126], [214, 146, 30], o);
    kok.querySelectorAll('#m46-bust [data-a]').forEach(p => p.setAttribute('fill', a));
    kok.querySelectorAll('#m46-bust path[data-g]').forEach(p => p.setAttribute('fill', g));
    cizgi.setAttribute('stroke', karis([66, 84, 90], [150, 88, 6], o));
    isik.setAttribute('r', 150 + n * 12);
    catlaklar.forEach((c, i) => { if (i < catlaklar.length - KALAN[n]) c.setAttribute('display', 'none'); else c.removeAttribute('display'); });
    kok.querySelectorAll('.sahne [data-s]').forEach(p => {
      if (p.dataset.s === String(s)) p.removeAttribute('display'); else p.setAttribute('display', 'none');
    });
    const b = document.createElement('b'); b.textContent = DURUM[s][0];
    kutu.replaceChildren(b, ' ' + DURUM[s][1]);
    cubuk.setAttribute('aria-valuetext', `${n} / 10: ${DURUM[s][0]}`);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
