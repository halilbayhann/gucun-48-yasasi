// 2. yasa: tekne. Dostlar kaptana bakar, rakipler kayaya. Rakip sayısı arttıkça rota değişir.
{
  const al = s => document.querySelector('#m2 ' + s), cubuk = al('#m2-kisi');
  // [hüküm, açıklama, teknenin yeri (x, y, eğim), rota, okun yeri (x, y, yön)]
  const DURUM = [
    ['Herkes sana bakıyor.', 'Dört dostun da seni alkışlıyor. Kayayı kimse görmedi, çünkü önüne bakan yoktu.', [84, 0, -6]],
    ['Tek ses alkışa karıştı.', 'Rakibin “Önümüzde kaya var” dedi. Üç dostun sesi onunkini bastırdı, kayayı son anda sıyırdın.', [34, 4, -2], 'M520 548C548 546 560 512 590 504S650 510 686 502', [694, 500, -10]],
    ['Yol açık.', 'İkisi önünü gözlüyor, ikisi sana güç veriyor. Kaya vaktinde görüldü, etrafından dolaştın.', [0, 0, 0], 'M474 552C520 584 604 584 654 556C676 544 690 530 698 514', [700, 509, -64]],
    ['Geçersin, ama yorularak.', 'Kaya görüldü. Şimdi her dönüş bir tartışma ve yaslanabileceğin tek bir omuz kaldı.', [-10, 0, 0], 'M464 556C480 526 506 528 518 554S552 584 570 554S606 526 622 554S660 580 684 544', [688, 537, -60]],
    ['Dümen kimde?', 'Dördü de yolu iyi biliyor, dördü de kendi yolunu istiyor. Tekne olduğu yerde dönüp duruyor.', [-14, 4, 3], 'M472 556C560 610 684 588 672 540C660 500 540 504 536 542C534 578 630 580 630 550C630 530 596 526 584 538', [577, 544, 140]],
  ];
  const goster = (s, a) => { al(s).style.display = a ? '' : 'none'; };
  const ciz = () => {
    const n = +cubuk.value, [ad, soz, [x, y, a], rota, ok] = DURUM[n], kavga = n === 4;
    for (let k = 1; k <= 4; k++) {
      const rakip = k > 4 - n; // rakipler önden başlayarak oturur
      goster('#m2-d' + k, !rakip);
      goster('#m2-t' + k, rakip && kavga);
      if (k > 1) goster('#m2-r' + k, rakip && !kavga);
    }
    goster('#m2-dolu', !kavga); goster('#m2-bos', kavga);
    goster('#m2-carp', n === 0); goster('#m2-siyrik', n === 1);
    goster('#m2-rota', rota); goster('#m2-ok', ok);
    if (rota) {
      al('#m2-rota').setAttribute('d', rota);
      al('#m2-ok').setAttribute('transform', `translate(${ok[0]} ${ok[1]}) rotate(${ok[2]})`);
    }
    al('#m2-tekne').style.transform = `translate(${x}px, ${y}px) rotate(${a}deg)`;
    const b = document.createElement('b'); b.textContent = ad;
    al('#m2-durum').replaceChildren(b, ' ' + soz);
    cubuk.setAttribute('aria-valuetext', `${n} rakip, ${4 - n} dost. ${ad}`);
  };
  ciz();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) al('#m2-tekne').style.transition = 'transform .6s ease-out';
  cubuk.addEventListener('input', ciz);
}
