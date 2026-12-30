// 24. yasa: tahta yaklaşma çubuğu. Saraylı kapıdan tahtın koluna ilerler, kralın yüzü mesafeye göre değişir.
{
  const al = s => document.querySelector('#m24-' + s), cubuk = al('mesafe');
  const DURUM = [
    [20, 'Kapıda.', 'Kapının arkasından bakıyorsun. İşini iyi yapıyor olabilirsin, içeride bunu bilen yok.'],
    [42, 'Kalabalıkta.', 'Salondasın, şapkanı kaldırdın. Yanındaki iki kişi de kaldırdı. Kral hiçbirinizi görmedi.'],
    [64, 'Yerinde.', 'Basamakların dibinde durdun, eğildin. Işık üstüne düştü, kral elini uzattı.'],
    [84, 'Bir basamak fazla.', 'Parmağını uzatıp ona işini öğretiyorsun. Haklı olsan bile salon artık sesini dinliyor, sözünü değil.'],
    [101, 'Tahtın kolunda.', 'Kolunu omzuna attın, tacını da denedin. Şimdiye kadar gülüp geçmişti. Bu kez gülmüyor.'],
  ];
  // her duruş için: başlangıç ve bitiş yeri (ayak noktası)
  const YER = [[[84, 544], [102, 544]], [[214, 560], [244, 560]], [[276, 560], [296, 560]], [[382, 506], [402, 506]], [[482, 328], [482, 328]]];
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const n = DURUM.findIndex(k => p < k[0]), bas = n ? DURUM[n - 1][0] : 0, t = sinir(bas, DURUM[n][0] - 1);
    YER.forEach(([a, b], i) => {
      const g = al('s' + i);
      g.style.display = i === n ? '' : 'none';
      g.setAttribute('transform', `translate(${(a[0] + t * (b[0] - a[0])).toFixed(1)} ${(a[1] + t * (b[1] - a[1])).toFixed(1)})`);
    });
    const yuz = [0, 0, 1, 2, 3][n], kol = [0, 0, 1, 2, 0][n];
    [0, 1, 2, 3].forEach(i => { al('yuz' + i).style.display = i === yuz ? '' : 'none'; });
    [0, 1, 2].forEach(i => { al('kol' + i).style.display = i === kol ? '' : 'none'; });
    al('tac').style.display = n === 4 ? 'none' : '';
    al('sapka').style.opacity = n === 4 ? 1 : 0;
    al('bas').setAttribute('transform', `rotate(${[4, 4, -9, 7, -4][n]} 608 250)`);
    al('isik').style.opacity = n === 2 ? .26 : 0;
    al('kalabalik').style.opacity = n > 2 ? .55 : 1;
    al('k2').setAttribute('transform', `translate(${n > 1 ? -76 : 0} 0)`);
    al('k1').setAttribute('transform', `translate(${n > 1 ? -36 : 0} 0)`);
    const e = n === 4 ? 1 : 0, y = n === 3 ? t : 0;
    al('b1').setAttribute('transform', `translate(-22 0) rotate(${(e ? 54 : n === 3 ? -4 - 16 * y : 0).toFixed(1)} 486 452)`);
    al('b2').setAttribute('transform', `translate(-22 0) rotate(${(e ? -54 : -6 * y).toFixed(1)} 734 452)`);
    const q = DURUM[n], kutu = al('durum');
    if (kutu.dataset.d !== q[1]) {
      kutu.dataset.d = q[1];
      const kalin = document.createElement('b'); kalin.textContent = q[1];
      kutu.replaceChildren(kalin, ' ' + q[2]);
    }
    cubuk.setAttribute('aria-valuetext', q[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
