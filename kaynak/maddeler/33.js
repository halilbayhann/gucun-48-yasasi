// 33. yasa: göğsündeki kilit. Düğmeler anahtarı seçer; yüz, anahtarın başı ve kapağın içindeki değişir.
{
  const al = s => document.querySelector('#m33 ' + s), hepsi = s => document.querySelectorAll('#m33 ' + s);
  const SOZ = {
    gurur: ['Kilit açıldı.', '“Bunu senden başkası yapamaz” dediler. Okumadan imzaladı.'],
    korku: ['Bir tehdit yetti.', '“Hakkınızda işlem var” dediler. Parayı kendi eliyle gönderdi.'],
    acele: ['Düşünmeye vakit yok.', '“Son on dakika” dediler. Şifresini yazdı, sonra kendine kızdı.'],
    yalniz: ['Sessizce açıldı.', 'Aylardır hatırını soran tek kişiydi. Kimseye söylemediğini ona söyledi.'],
    tani: ['Anahtar boşa döndü.', 'Kilidinin yerini biliyor, elini üstüne koydu: “Yarın konuşalım.”'],
  };
  const goster = (oge, acik) => { oge.style.display = acik ? '' : 'none'; };
  const sec = ad => {
    for (const d of hepsi('.secim button')) d.setAttribute('aria-pressed', d.dataset.a === ad);
    for (const tur of ['yuz', 'ic', 'bas']) for (const g of hepsi(`[data-${tur}]`)) goster(g, g.dataset[tur] === ad);
    const kapali = ad === 'tani';
    goster(al('#m33-kapali'), kapali); goster(al('#m33-el'), kapali);
    goster(al('#m33-ic'), !kapali); goster(al('#m33-kanat'), !kapali);
    if (kapali) al('#m33-anahtar').setAttribute('transform', 'translate(-14 62) rotate(14 150 560)');
    else al('#m33-anahtar').removeAttribute('transform');
    const kutu = al('#m33-durum'), b = document.createElement('b');
    b.textContent = SOZ[ad][0]; kutu.replaceChildren(b, ' ' + SOZ[ad][1]);
  };
  for (const d of hepsi('.secim button')) d.addEventListener('click', () => sec(d.dataset.a));
}
