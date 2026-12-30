// 1. yasa: ışık çubuğu. Vezirin meşalesi güçlendikçe kral önce aydınlanır, sonra gölgede kalır.
{
  const al = s => document.querySelector('#m1 ' + s), cubuk = al('#m1-isik');
  const DURUM = [
    [18, 'Görünmezsin.', 'Kral seni fark etmiyor. Güvendesin ama kimse sana önemli bir iş vermez.'],
    [38, 'Fark ediliyorsun.', 'İşini iyi yapıyorsun. Kral adını yeni yeni öğreniyor.'],
    [64, 'Tam yerinde.', 'Işığın kralın üzerine düşüyor. O parlıyor, sen de vazgeçilmez oluyorsun.'],
    [82, 'Dikkat.', 'Bakışlar kraldan sana kayıyor. O da bunu görüyor ama sana söylemeyecek.'],
    [101, 'Kral gölgede kaldı.', 'Salonda bir tek sen görünüyorsun. Karanlıktan sana bakan iki göz dışında.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    [...al('#m1-halka').children].forEach((c, i) => c.setAttribute('r', (18 + p * 5.4) * (1 - i * .23)));
    al('#m1-kralisik').style.opacity = p <= 50 ? .28 + .72 * sinir(5, 45) : 1 - sinir(62, 90);
    al('#m1-gozler').style.opacity = sinir(80, 92);
    const u = 20 + 170 * sinir(45, 100);
    al('#m1-golge').setAttribute('d', `M326 506H624L${624 + u * 1.5} ${506 + u * .5}H${330 + u * 1.1}Z`);
    al('#m1-alev').setAttribute('transform', `translate(300 262) scale(${.55 + p / 85}) translate(-300 -262)`);
    const d = DURUM.find(x => p < x[0]), kutu = al('#m1-durum');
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
