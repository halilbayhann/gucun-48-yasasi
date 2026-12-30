// 38. yasa: renk çubuğu. Balığın içindeki renk büyüdükçe önce yakındaki balık açılır, sonra sürü dağılır ve levrek gelir.
{
  const al = s => document.querySelector('#m38 ' + s), cubuk = al('#m38-pay');
  const DURUM = [
    [13, 'Rengin kayboldu.', 'Sürüden kimse seni ayıramıyor. Bu kadar uzun saklanırsan bir gün sen de ayıramazsın.'],
    [38, 'Rengin sende kaldı.', 'Dışarıdan herkes gibi yüzüyorsun. İçindekini yalnız sen biliyorsun.'],
    [63, 'Yakınındaki gördü.', 'Biraz açıldın, yanındaki de kendi rengini gösterdi. Meğer yalnız değilmişsin.'],
    [88, 'Göze battın.', 'Artık bütün sürü seni görüyor. Yanındaki rengini hemen kapattı. Uzakta iri bir gölge döndü.'],
    [101, 'Seçildin.', 'Sürü dağıldı. Levreğin gözünde artık tek bir balık var.'],
  ];
  const kacan = [...document.querySelectorAll('#m38 [data-k]')].map(g => [g, g.dataset.k.split(' ').map(Number)]);
  // rengi, balığın gövdesine göre küçültüp büyütür
  const boya = (g, k) => { g.style.display = k > .02 ? '' : 'none'; g.setAttribute('transform', `translate(${k < .7 ? 17 * k : 35 * (1.04 - k)} 0) scale(${k})`); };
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    boya(al('#m38-renk'), .7 * sinir(8, 50) ** .45 + .34 * sinir(52, 70));
    boya(al('#m38-komsu'), .66 * sinir(38, 50) * (1 - sinir(60, 72)));
    const u = sinir(60, 90);
    for (const [g, [x, y, d, mx, my]] of kacan) g.setAttribute('transform', `translate(${x * u} ${y * u}) rotate(${d * u} ${mx} ${my})`);
    const l = al('#m38-levrek');
    l.style.opacity = sinir(62, 72);
    l.setAttribute('transform', `translate(${430 * (1 - sinir(60, 100)) ** 2.6} 0)`);
    const d = DURUM.find(x => p < x[0]), kutu = al('#m38-durum');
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
