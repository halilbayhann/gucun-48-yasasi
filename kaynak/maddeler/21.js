// 21. yasa: maske çubuğu. Sen saf göründükçe rakibin gardı iner, taşları dağılır. Uçta karşı koltuk boşalır.
{
  const al = s => document.querySelector('#m21-' + s), cubuk = al('maske');
  // taşların yeri: herkes tetikte, rakip gevşemiş, şah açıkta
  const TAS = {
    piyon1: [[425, 462], [366, 462], [338, 462]], piyon2: [[433, 495], [382, 495], [335, 495]],
    kale1: [[419, 436], [430, 436], [306, 436]], kale2: [[443, 536], [460, 536], [394, 536]],
    vezir: [[478, 480], [420, 480], [240, 497]], karasah: [[526, 480], [526, 480], [526, 480]],
    at: [[257, 449], [257, 449], [440, 466]], sah: [[199, 480], [199, 480], [199, 480]], beyaz: [[284, 515], [284, 515], [284, 515]],
  };
  const DURUM = [
    [17, 'Bildiğin ortada.', 'Ne kadar iyi oynadığını ilk dakikada gösterdin. Rakip kollarını kavuşturdu, taşlarıyla duvar ördü.'],
    [40, 'Duvar gevşiyor.', 'Her hamleni açıklamayı bıraktın. Karşındaki de taşlarını yavaş yavaş öne sürüyor.'],
    [64, 'Sen soruyorsun, o anlatıyor.', 'Kadehini kaldırdı, sana oyunu öğretiyor. En çok şey burada öğrenilir ve kimseyi kandırmış sayılmazsın.'],
    [88, 'Şahını açıkta bıraktı.', 'Vezirini senin önüne kadar sürdü. Kazanabilirsin. Maske indiğinde karşına bir daha böyle rahat oturmaz.'],
    [101, 'Karşı koltuk boş.', 'Rolü fazla oynadın. Seni kimse ciddiye almıyor, kimse seninle masaya oturmuyor.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), ara = (a, b, t) => a + (b - a) * t;
    const m = sinir(0, 84), x = ara(300, 151, m), y = ara(292, 230, m), o = ara(.86, 1, m);
    al('yuz').setAttribute('transform', `translate(${x} ${y}) rotate(${ara(14, 0, m)}) scale(${o})`);
    al('kol').setAttribute('d', `M224 342L${ara(262, 244, m)} ${ara(414, 404, m)}L${x + ara(-10, 12, m)} ${y + ara(100, 118, m)}`);
    const a = sinir(12, 50), b = sinir(56, 72);
    for (const k in TAS) {
      const t = TAS[k], i = b > 0 ? 1 : 0, s = b > 0 ? b : a;
      const yatik = p >= 88 && (k === 'at' || k === 'beyaz') ? ' rotate(-78)' : '';
      al(k).setAttribute('transform', `translate(${ara(t[i][0], t[i + 1][0], s)} ${ara(t[i][1], t[i + 1][1], s)})${yatik}`);
      if (/piyon|kale|vezir|kara/.test(k)) al(k).style.opacity = p < 88 ? 1 : 0;
    }
    al('rakip').setAttribute('transform', `translate(${ara(-10, 8, a)} ${ara(0, 5, a)})`);
    al('rakip').style.opacity = p < 88 ? 1 : 0;
    al('uyanik').style.opacity = p < 28 ? 1 : 0;
    al('rahat').style.opacity = p >= 28 && p < 64 ? 1 : 0;
    al('gulen').style.opacity = p >= 64 ? 1 : 0;
    al('kavusuk').style.opacity = p < 40 ? 1 : 0;
    al('kadeh').style.opacity = p >= 40 ? 1 : 0;
    const d = DURUM.find(q => p < q[0]), kutu = al('durum');
    if (kutu.dataset.d !== d[1]) {
      kutu.dataset.d = d[1];
      const kalin = document.createElement('b'); kalin.textContent = d[1];
      kutu.replaceChildren(kalin, ' ' + d[2]);
    }
    cubuk.setAttribute('aria-valuetext', d[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
