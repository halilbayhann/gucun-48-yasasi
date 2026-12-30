// 32. yasa: susuzluk çubuğu. Yolcu susadıkça serap büyür, arkasındaki gerçek kuyu silikleşir.
{
  const al = s => document.querySelector('#m32 ' + s), cubuk = al('#m32-susuz');
  const DURUM = [
    [16, 'Ufuk boş.', 'Suya kanmış yolcu uzakta yalnız kum görür. Ona su satmak zordur.'],
    [40, 'Bir parıltı.', 'Uzakta bir şey ışıldıyor. Kuyu hemen arkasında, ama ipini çekmek gerekiyor.'],
    [64, 'Ufukta bir şehir var.', 'Kuleler, hurmalar, hazır su. İp yok, kova yok. Adımları hızlandı.'],
    [86, 'Kuyuyu artık görmüyor.', 'Gerçek su arkasında kaldı. Dönmesini söyleyen dostuna da kızar.'],
    [101, 'Serap, sudan daha gerçek.', 'Çölde hiçbir şey değişmedi, yalnız susuzluğu arttı. Hayal satanlar tam bu anı bekler.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const adam = 292 + 106 * sinir(12, 100);
    al('#m32-adam').setAttribute('transform', `translate(${adam} 508)`);
    al('#m32-kol').setAttribute('transform', `rotate(${62 - 70 * sinir(8, 80)} 8 -128)`);
    al('#m32-serap').setAttribute('transform', `translate(560 ${398 - 12 * sinir(60, 100)}) scale(${.42 + .72 * sinir(14, 100)}) translate(-560 -398)`);
    al('#m32-serap').setAttribute('opacity', sinir(14, 78));
    al('#m32-kuyu').setAttribute('opacity', 1 - .76 * sinir(30, 92));
    al('#m32-gunes').setAttribute('transform', `translate(560 214) scale(${.72 + p * .004}) translate(-560 -214)`);
    [...al('#m32-izler').children].forEach((iz, i) => iz.setAttribute('opacity', 268 + i * 18 < adam - 44 ? 1 : 0));
    const d = DURUM.find(x => p < x[0]), kutu = al('#m32-durum');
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
