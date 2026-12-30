// 17. yasa: yaylı kutu. Hep aynı → uyku, ölçülü belirsizlik → merak, sürekli patlama → ürküntü, sonra boş meydan.
{
  const al = s => document.querySelector('#m17 ' + s), cubuk = al('#m17-yay');
  const DURUM = [
    [22, 'Herkes ezberledi.', 'Her gün aynı saatte aynı yüz. Güvenli ve biraz sıkıcı. Rakibin de sıradaki hareketini biliyor.', 0, 0],
    [44, 'Kapak iniyor.', 'Planını artık herkese anlatmıyorsun. Kuşlar başlarını kaldırdı.', 1, 0],
    [66, 'Merak ettiler.', 'Kapak aralık, içeride bir şey var. Herkes bakıyor, kimse kaçmıyor. Sürprizin iyi olduğu yer burası.', 1, -1],
    [86, 'Korktular.', 'Ne zaman fırlayacağın belli değil. Merak bitti, kuşlar havalandı.', 2, 1],
    [101, 'Meydan boş.', 'Kimse sana ne diyeceğini bilmiyor, o yüzden kimse gelmiyor. Artık şaşırtacak biri de kalmadı.', -1, 2],
  ];
  const goster = (grup, n) => [...grup.children].forEach((k, i) => { k.style.opacity = i === n ? 1 : 0; });
  const yuzler = [...al('#m17-bas').children].slice(1);
  // yay: taban ile boyun arasındaki eğri üstünde zikzak
  const yay = (kx, ky, ux, uy, en) => {
    const tx = 400, ty = 344, S = 9, n = [];
    const nokta = t => [(1 - t) * (1 - t) * tx + 2 * (1 - t) * t * kx + t * t * ux, (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * ky + t * t * uy];
    for (let i = 0; i <= S * 2; i++) {
      const t = i / (S * 2), [x, y] = nokta(t), [a, b] = nokta(Math.min(1, t + .01)), [c, d] = nokta(Math.max(0, t - .01));
      const l = Math.hypot(a - c, b - d) || 1, e = i === 0 || i === S * 2 ? 0 : (i % 2 ? en : -en);
      n.push((x - (b - d) / l * e).toFixed(1) + ' ' + (y + (a - c) / l * e).toFixed(1));
    }
    al('#m17-sarmal').setAttribute('d', 'M' + n.join('L'));
    const l = Math.hypot(ux - kx, uy - ky) || 1, dx = (ux - kx) / l, dy = (uy - ky) / l;
    al('#m17-bas').setAttribute('transform', `translate(${(ux + dx * 38).toFixed(1)} ${(uy + dy * 38).toFixed(1)}) rotate(${(Math.atan2(dy, dx) * 180 / Math.PI + 90).toFixed(1)})`);
  };
  const ciz = () => {
    const p = +cubuk.value, d = DURUM.find(x => p < x[0]);
    const kapali = d[4] < 0, f = p < 66 ? 0 : Math.min(1, (p - 66) / 20);
    if (p < 44) yay(400, 280, 400, 236 + Math.max(0, p - 18) * 1.7, 30);
    else if (p < 86) yay(330 + f * 20, 250, 420 + f * 20, 190 - f * 34, 34);
    else yay(486, 60, 596, 356, 26);
    al('#m17-sarmal').style.opacity = al('#m17-bas').style.opacity = kapali ? 0 : 1;
    al('#m17-acik').style.opacity = kapali ? 0 : 1;
    al('#m17-goz').style.opacity = kapali ? 1 : 0;
    yuzler.forEach((k, i) => { k.style.opacity = i === d[4] ? 1 : 0; });
    goster(al('#m17-kuslar'), d[3]);
    al('#m17-konfeti').style.opacity = d[3] === 2 ? 1 : 0;
    al('#m17-tuy').style.opacity = d[3] < 0 ? 1 : 0;
    const kutu = al('#m17-durum');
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
