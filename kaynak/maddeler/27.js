// 27. yasa: dört düğme, bir kalabalığın kuruluşu ve çözülüşü. Sahnedeki her parça data-s ile hangi adımda görüneceğini söyler.
{
  const kok = document.querySelector('#m27'), dugmeler = [...kok.querySelectorAll('.secim button')], kutu = kok.querySelector('#m27-durum');
  const DURUM = [
    ['Herkes kendi derdini duydu.', 'Sahneden gelen söz “her şey değişecek” kadar geniş. Hasta şifa anladı, borçlu para, yalnız olan bir yuva.'],
    ['Kalabalık törene katıldı.', 'Işık, müzik, aynı anda kalkan kollar. Yanındaki inanınca kuşkunu söylemek zorlaşıyor.'],
    ['Kapı sürgülendi.', 'Herkes aynı renge girdi. Kuşkulanana “düşman”, gitmek isteyene “hain” deniyor. İçeride tek ses var.'],
    ['Perdenin yanı aralandı.', 'Biri “Bunu nereden biliyorsun?” diye sordu. Dev görüntü, lambanın önündeki küçük bir maketin gölgesiymiş.'],
  ];
  const sec = n => {
    dugmeler.forEach((d, i) => d.setAttribute('aria-pressed', i === n));
    kok.querySelectorAll('.sahne [data-s]').forEach(g => {
      if (g.dataset.s.split(' ').includes(String(n))) g.removeAttribute('display'); else g.setAttribute('display', 'none');
    });
    const b = document.createElement('b'); b.textContent = DURUM[n][0];
    kutu.replaceChildren(b, ' ' + DURUM[n][1]);
  };
  dugmeler.forEach((d, i) => d.addEventListener('click', () => sec(i)));
  sec(0);
}
