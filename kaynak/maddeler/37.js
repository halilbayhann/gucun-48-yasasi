// 37. yasa: sahne ışığı çubuğu. Tek ışık herkesi gemiye baktırır; fazlası göz kamaştırır, hepsi yanınca karton dekor ve fatura görünür.
{
  const al = s => document.querySelector('#m37 ' + s), cubuk = al('#m37-isik');
  const DURUM = [
    [15, 'Kimse bilmiyor.', 'Gemi orada, altını da var. Arka sıradan biri paltosunu aldı bile.'],
    [40, 'Bir kıpırtı.', 'Mum ışığında mor bir yelken seçiliyor. İki kişi birbirine eğildi: “Gördün mü?”'],
    [68, 'Herkes aynı yere bakıyor.', 'Tek ışık, tek gemi. Salon kendiliğinden sustu.'],
    [89, 'Göz kamaştı.', 'Beş ışık birden yanıyor. Eller gözlerde, gemiyi gören yok.'],
    [101, 'Dekor göründü.', 'Yelken kartonmuş, arkası kalas. Sigorta attı, fatura da indi.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, d = DURUM.findIndex(x => p < x[0]);
    const gor = (s, v) => al('#m37-' + s).setAttribute('opacity', v);
    for (let k = 0; k < 5; k++) {
      gor('s' + k, k === d ? 1 : 0);
      gor('l' + k, d > 2 || (d === 2 && k === 2) ? 1 : 0);
    }
    gor('on', d < 4 ? 1 : 0);
    for (const s of ['arka', 'fatura', 'duman']) gor(s, d === 4 ? 1 : 0);
    gor('kara', d ? 0 : .94 - p * .004);
    gor('kara1', d === 1 ? .9 - (p - 15) * .004 : 0);
    gor('kara2', d === 2 ? .8 - (p - 40) * .006 : 0);
    gor('mum', d === 1 ? 1 : 0);
    gor('tek', d === 2 ? .12 + (p - 40) * .005 : 0);
    gor('bes', d === 3 ? .8 + (p - 68) * .01 : 0);
    const [, ad, soz] = DURUM[d], kutu = al('#m37-durum');
    if (kutu.dataset.d !== ad) {
      kutu.dataset.d = ad;
      const b = document.createElement('b'); b.textContent = ad;
      kutu.replaceChildren(b, ' ' + soz);
    }
    cubuk.setAttribute('aria-valuetext', ad);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
