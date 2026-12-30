{
  const al = s => document.querySelector('#m40 ' + s);
  const dugmeler = [...document.querySelectorAll('#m40-secim button')];
  const HAL = [
    ['2 kilo al', 'Fiyatı kasada.', 'Bir dilim tattın, tezgâhtar gülümsedi. Şimdi eli boş çıkmak ayıp gibi geliyor.'],
    ['Rehberin', 'Fiyatı telefonunda.', 'Para istemedi, izin istedi. Rehberin, konumun ve her günden bir saatin gitti.'],
    ['Söz hakkı', 'Fiyatı evinin içinde.', '“Hediyemiz olsun” dediler. Şimdi perdenin rengini de onlar seçiyor.'],
    ['', 'İpi yok.', 'Çeşmeyi yaptıran kişi içeni tanımıyor, ondan bir şey beklemiyor. Rahatça iç.']
  ];
  const BAGLI = 'M306 388C390 376 420 466 500 482S566 416 566 300';
  const SERBEST = 'M306 388C390 376 420 466 470 500C516 526 566 520 560 494C554 472 520 486 536 510C548 526 590 530 622 522';
  const sec = i => {
    dugmeler.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    HAL.forEach((h, k) => { al('#m40-e' + (k + 1)).setAttribute('display', k === i ? 'inline' : 'none'); });
    al('#m40-el').setAttribute('display', i === 3 ? 'none' : 'inline');
    al('#m40-ip1').setAttribute('d', i === 3 ? SERBEST : BAGLI);
    al('#m40-ip2').setAttribute('d', i === 3 ? SERBEST : BAGLI);
    al('#m40-ip1').setAttribute('transform', 'translate(0 5)');
    al('#m40-etiket').textContent = HAL[i][0];
    const b = document.createElement('b');
    b.textContent = HAL[i][1];
    al('#m40-durum').replaceChildren(b, ' ' + HAL[i][2]);
  };
  dugmeler.forEach((b, i) => b.addEventListener('click', () => sec(i)));
  sec(0);
}
