// 35. yasa: mevsim çubuğu. Buğday ekimden güz yağmuruna kadar değişir; orağın doğru olduğu tek bir aralık var.
{
  const al = s => document.querySelector('#m35 ' + s), cubuk = al('#m35-mevsim');
  const DURUM = [
    [18, 'Toprağın altında.', 'Yukarıdan bakınca tarla bomboş. Kazıp bakan, tohumu öldürür.'],
    [42, 'Daha yeşil.', 'Boy attı ama başağı boş. Bugün biçen yalnız ot götürür.'],
    [64, 'Az kaldı.', 'Uzaktan olmuş gibi duruyor. Eline alıp sıkınca başaktan süt çıkıyor.'],
    [84, 'Şimdi.', 'Tane sert, sap kuru, gökyüzü açık. Bu kapı birkaç gün açık kalır.'],
    [101, 'Geç kaldın.', 'Taneler toprağa döküldü. Kargalar senden önce uyandı.'],
  ];
  const ACIK = [[0, 143, 211, 106], [42, 108, 198, 89], [62, 201, 207, 77], [74, 247, 194, 58], [84, 234, 176, 56], [100, 168, 122, 66]];
  const KOYU = [[0, 93, 168, 68], [42, 63, 154, 69], [62, 143, 154, 51], [74, 207, 144, 29], [84, 189, 127, 34], [100, 119, 82, 42]];
  const renk = (dizi, p) => {
    const i = Math.max(1, dizi.findIndex(x => p <= x[0])), a = dizi[i - 1], b = dizi[i], t = (p - a[0]) / (b[0] - a[0]);
    return `rgb(${[1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * t)).join(' ')})`;
  };
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const kulak = sinir(34, 68), dok = sinir(82, 100), svg = al('.sahne svg');
    const don = (s, t) => al(s).setAttribute('transform', t), gor = (s, o) => al(s).setAttribute('opacity', o);
    svg.style.setProperty('--m35a', renk(ACIK, p));
    svg.style.setProperty('--m35b', renk(KOYU, p));
    don('#m35-boy', `scale(${Math.max(.001, .34 * sinir(6, 30) + .66 * sinir(24, 58))})`);
    don('#m35-kulak', `translate(1 -236) rotate(${8 * kulak + 10 * sinir(60, 80) + 96 * dok}) scale(${.2 + .62 * kulak - .08 * dok})`);
    don('#m35-gunes', `translate(${110 + 5 * p} ${200 - 100 * (1 - ((p - 62) / 62) ** 2)}) scale(${.62 + .46 * sinir(0, 70)})`);
    don('#m35-bulut', 'translate(330 108) scale(1.25)');
    gor('#m35-gunes', 1 - dok); gor('#m35-bulut', dok); gor('#m35-dolu', 1 - sinir(84, 96));
    gor('#m35-kar', 1 - sinir(8, 20)); gor('#m35-tohum', 1 - sinir(16, 30)); gor('#m35-kok', sinir(16, 34));
    gor('#m35-gec', sinir(84, 94)); gor('#m35-demet', p >= 64 && p < 84 ? 1 : 0);
    don('#m35-kol', `rotate(${p < 64 ? 34 * sinir(30, 58) : p < 84 ? 96 : -8} 546 276)`);
    don('#m35-bas', `rotate(${p >= 84 ? -10 : p < 18 ? -6 : 0} 572 236)`);
    al('#m35-agiz').setAttribute('d', p < 64 ? 'M542 224C548 226 554 226 560 222' : p < 84 ? 'M540 220C546 230 556 230 562 220' : 'M542 228C548 220 556 220 561 226');
    const d = DURUM.find(x => p < x[0]), kutu = al('#m35-durum');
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
