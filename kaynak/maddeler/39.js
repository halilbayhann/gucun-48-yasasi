{
  const al = s => document.querySelector('#m39 ' + s), cubuk = al('#m39-ofke');
  const DURUM = [
    [13, 'Su berrak.', 'Kepçeyi de görüyorsun, onu tutan eli de. Bu sözün sana neden şimdi söylendiğini düşünecek yerin var.'],
    [38, 'Su kıpırdadı.', 'Canın sıkıldı, bu olağan. Kepçe hâlâ görünüyor. Cevabını birazdan da verebilirsin.'],
    [63, 'Dip kalktı.', 'Eski meseleler de suya karıştı. Artık bugünkü sözü değil, üç yıl öncekini de cevaplıyorsun.'],
    [88, 'Göz gözü görmüyor.', 'Haklı olduğundan eminsin ve hemen bir şey yapmak istiyorsun. Kepçe şu an tam yanında.'],
    [101, 'Avlandın.', 'Ne dediğini yarın başkalarından öğreneceksin. Kepçeyi tutan el ise gayet sakin.']
  ];
  const kar = (a, b, t) => a + (b - a) * t;
  const renk = t => 'rgb(' + [[131, 122], [205, 84], [251, 38]].map(c => Math.round(kar(c[0], c[1], t))).join(',') + ')';
  const YOL = [[0, 440, 116, 68, 262, 446], [25, 404, 262, 32, 272, 428], [50, 356, 290, 38, 300, 404], [75, 398, 292, 30, 350, 372], [90, 380, 300, 36, 376, 330], [100, 404, 98, 62, 392, 132]];
  const ciz = () => {
    const p = +cubuk.value, t = p / 100;
    const i = Math.max(1, YOL.findIndex(y => p <= y[0])), a = YOL[i - 1], b = YOL[i], o = (p - a[0]) / (b[0] - a[0]);
    const [, x, y, aci, bx, by] = a.map((v, k) => kar(v, b[k], o));
    const r = aci * Math.PI / 180, kol = 206;
    al('#m39-kepce').setAttribute('transform', `translate(${x} ${y}) rotate(${aci})`);
    al('#m39-kol').setAttribute('transform', `translate(${x + kol * Math.sin(r)} ${y - kol * Math.cos(r)})`);
    const avda = p > 92;
    al('#m39-av').style.opacity = avda ? 1 : 0;
    al('#m39-balik').style.opacity = avda ? 0 : 1;
    al('#m39-balik').setAttribute('transform', `translate(${bx} ${by}) rotate(${p < 40 ? -14 : -4}) scale(-1 1)`);
    const dalga = kar(4, 26, t), su = 238;
    let d = `M80 ${su}`;
    for (let k = 0; k < 6; k++) d += `Q${120 + k * 90} ${su + (k % 2 ? dalga : -dalga)} ${170 + k * 90} ${su}`;
    al('#m39-su').setAttribute('d', d + 'V580H80Z');
    al('#m39-su').setAttribute('fill', renk(Math.min(1, t * 1.15)));
    al('#m39-toz').style.opacity = Math.min(1, Math.max(0, (p - 12) / 40));
    al('#m39-toz').setAttribute('transform', `translate(0 ${kar(90, -50, t)})`);
    al('#m39-perde').style.opacity = p < 30 ? 0 : Math.min(.82, (p - 30) / 60);
    al('#m39-kas').setAttribute('transform', `translate(0 ${kar(0, 12, t)}) rotate(${kar(4, -24, t)} 216 278)`);
    al('#m39-goz').setAttribute('transform', `translate(0 ${312 * (1 - kar(1, .62, t))}) scale(1 ${kar(1, .62, t)})`);
    al('#m39-agiz').setAttribute('d', `M156 413Q178 ${kar(416, 398, t)} 200 ${kar(404, 420, t)}`);
    al('#m39-buhar').style.opacity = Math.max(0, (p - 58) / 25);
    const s = DURUM.find(e => p < e[0]), kutu = al('#m39-durum');
    if (kutu.dataset.d !== s[1]) { kutu.dataset.d = s[1]; const e = document.createElement('b'); e.textContent = s[1]; kutu.replaceChildren(e, ' ' + s[2]); }
    cubuk.setAttribute('aria-valuetext', s[1]);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
