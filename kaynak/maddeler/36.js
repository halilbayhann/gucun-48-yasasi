// 36. yasa: ilgi çubuğu. İlgi arttıkça ayak pompası balonu şişirir; saksıdaki çiçek aynı ilgiden pay alamayıp solar.
{
  const al = s => document.querySelector('#m36 ' + s), cubuk = al('#m36-ilgi');
  const DURUM = [
    [12, 'Söndü.', 'Ona hava veren kalmadı. Sen çiçeğin başındasın.'],
    [34, 'Avuç içi kadar.', 'Bir iki laf etti, dönüp bakmadın. Birazdan havası kaçar.'],
    [60, 'Ayağın pompada.', 'Her cevabınla biraz daha büyüyor. Çiçeği bugün sulamadın.'],
    [84, 'Lambaya dayandı.', 'Bağırınca herkes döndü baktı. Onu odaya sen tanıttın.'],
    [101, 'Oda artık onun.', 'Işık bile yer değiştirdi. Çiçek soldu, pompadaki ayak hâlâ senin.'],
  ];
  const BOY = [[0, .1], [10, .3], [34, .62], [60, 1.12], [84, 1.66], [100, 2]];
  const boyu = p => {
    const i = Math.max(1, BOY.findIndex(x => p <= x[0])), [a, x] = BOY[i - 1], [b, y] = BOY[i];
    return x + (y - x) * (p - a) / (b - a);
  };
  const ciz = () => {
    const p = +cubuk.value, k = boyu(p), basiyor = p >= 34;
    const don = (s, t) => al(s).setAttribute('transform', t), gor = (s, v) => al(s).setAttribute('opacity', v ? 1 : 0);
    don('#m36-balon', `translate(228 488) scale(${k})`);
    don('#m36-lamba', `rotate(${-24 * Math.max(0, (k - 1.35) / .65)})`);
    don('#m36-pedal', `translate(382 470) rotate(${basiyor ? 4 : -22})`);
    don('#m36-cicek', `translate(679 398) rotate(${basiyor ? -14 : 0}) scale(${basiyor ? .82 : 1})`);
    gor('#m36-balon', p >= 12); gor('#m36-sonuk', p < 12);
    gor('#m36-agizk', !basiyor); gor('#m36-agizb', basiyor);
    gor('#m36-sula', !basiyor); gor('#m36-pompala', basiyor);
    gor('#m36-sakin', p < 60); gor('#m36-kizgin', p >= 60);
    gor('#m36-cicek', p < 60); gor('#m36-solgun', p >= 60);
    const d = DURUM.find(x => p < x[0]), kutu = al('#m36-durum');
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
