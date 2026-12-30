{
  const al = s => document.querySelector('#m41 ' + s);
  const dugmeler = [...document.querySelectorAll('#m41-secim button')];
  const HAL = [
    ['Adım atamıyorsun.', 'Çizme sana büyük geldi. İçinde durdukça herkes sana değil, çizmeye bakıyor.'],
    ['Attığın adım senin değil.', 'Onun bastığı yerlere yetişmeye çalışıyorsun. Bacağın yetmiyor, yönü de o seçmiş.'],
    ['Yalınayak kaldın.', 'Ona benzememek için bıraktığı her şeyi attın. İşine yarayacak olan da gitti.'],
    ['Yürüyorsun.', 'Çizme saygın yerinde duruyor. Senin izlerin küçük, ama daha önce kimsenin basmadığı yerde.']
  ];
  const sec = i => {
    dugmeler.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    HAL.forEach((h, k) => al('#m41-e' + (k + 1)).setAttribute('display', k === i ? 'inline' : 'none'));
    const b = document.createElement('b');
    b.textContent = HAL[i][0];
    al('#m41-durum').replaceChildren(b, ' ' + HAL[i][1]);
  };
  dugmeler.forEach((b, i) => b.addEventListener('click', () => sec(i)));
  sec(0);
}
