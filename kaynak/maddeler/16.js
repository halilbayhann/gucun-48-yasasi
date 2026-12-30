// 16. yasa: ay inceldikçe pencereler açılır; ay çok uzun yok olunca insanlar kendi lambasını yakar.
{
  const al = s => document.querySelector('#m16 ' + s), cubuk = al('#m16-uzak'), R = 98, X = 478, Y = 158;
  const DURUM = [
    [18, 'Perdeler kapalı.', 'Her gece oradasın, dolunay gibi. Kimse kötü bir şey düşünmüyor, kimse bakmıyor da.'],
    [40, 'Birkaç perde aralandı.', 'Biraz eksildin. Bir iki kişi başını kaldırdı: “Bu gece değişik.”'],
    [70, 'Seni arıyorlar.', 'İnce bir hilal kaldı. Herkes pencerede. Geri döneceğini bildikleri için bekliyorlar.'],
    [82, 'Gökyüzü boş.', 'Artık görünmüyorsun. Bakanlar var ama iki pencerede lamba yandı bile.'],
    [101, 'Sokak lambası taktılar.', 'Çok uzun sürdü. Kendi ışıklarını yaktılar, içeri girdiler. Dönsen kimse hemen fark etmeyecek.'],
  ];
  const AC = [24, 36, 46, 18, 40, 30], KAPA = [84, 71, 90, 94, 86, 72];
  const evler = [...al('#m16-pencere').children];
  const ciz = () => {
    const p = +cubuk.value, f = p < 70 ? (1 + Math.cos(Math.PI * p / 70)) / 2 : 0;
    // ayın aydınlık yüzü: soldaki yarım daire ile iç kenarın eğrisi
    const r = Math.max(.01, R * Math.abs(2 * f - 1));
    al('#m16-kesyol').setAttribute('d', f < .02 ? '' : `M${X} ${Y - R}A${R} ${R} 0 0 0 ${X} ${Y + R}A${r} ${R} 0 0 ${f > .5 ? 0 : 1} ${X} ${Y - R}Z`);
    al('#m16-hale').style.opacity = f;
    evler.forEach((e, i) => {
      const hal = p >= KAPA[i] ? 2 : p >= AC[i] ? 1 : 0;
      [...e.children].forEach((k, n) => { k.style.opacity = n === hal ? 1 : 0; });
    });
    al('#m16-sokak').style.opacity = p >= 82 ? 1 : 0;
    const d = DURUM.find(x => p < x[0]), kutu = al('#m16-durum');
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
