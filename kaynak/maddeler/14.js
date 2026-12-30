// 14. yasa: dinleme çubuğu. Sen sustukça karşındakinin balonu dolar; fazla ileri gidince duvardaki gölgen casusa, onun balonu kilide döner.
{
  const al = s => document.querySelector('#m14 ' + s), cubuk = al('#m14-kulak');
  const DURUM = [
    [20, 'Hiçbir şey öğrenmedin.', 'Bütün akşam sen konuştun. O artık senin hakkında çok şey biliyor, sen onun hakkında hiçbir şey.'],
    [42, 'Söz ona geçiyor.', 'Sormaya başladın. İlk cevaplar geliyor: evi, işi, gününün nasıl geçtiği.'],
    [66, 'Dinliyorsun.', 'Hem soruyor hem anlatıyorsun. Bu masadan ikiniz de bir şey öğrenmiş olarak kalkarsınız.'],
    [84, 'Sohbet sorguya döndü.', 'Artık yalnız soruyorsun. Çok şey öğreniyorsun ama arkandaki gölgeye bir bak.'],
    [101, 'Kilit kapandı.', 'Fark etti. Bundan sonra sana söyleyeceği her şey, duymanı istediği şey olacak.'],
  ];
  const ESIK = [22, 42, 56, 70];
  // balon kutuları: [p, x, y, genişlik, yükseklik]
  const SOL = [[0, 16, 16, 640, 196], [15, 18, 30, 380, 170], [25, 20, 44, 350, 156], [50, 34, 92, 236, 122], [66, 238, 256, 68, 42], [100, 238, 256, 68, 42]];
  const SAG = [[0, 414, 256, 68, 42], [10, 414, 256, 68, 42], [25, 404, 104, 200, 112], [50, 398, 58, 292, 156], [100, 300, 14, 396, 200]];
  const ara = (k, p) => {
    const i = Math.max(1, k.findIndex(x => p <= x[0])), a = k[i - 1], b = k[i], t = (p - a[0]) / (b[0] - a[0]);
    return a.slice(1).map((v, n) => v + (b[n + 1] - v) * t);
  };
  const balon = ([x, y, w, h], ux, uy) => {
    const r = Math.min(34, h / 2, w / 2), t = Math.min(17, w / 7), b = Math.max(x + r + t, Math.min(x + w - r - t, ux));
    return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${b + t}L${ux} ${uy}L${b - t} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  };
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), goster = (s, v) => { al(s).style.opacity = v; };
    const s = ara(SOL, p), g = ara(SAG, p);
    al('#m14-solbalon').setAttribute('d', balon(s, 250, 326));
    al('#m14-sagbalon').setAttribute('d', balon(g, 470, 326));
    // senin sözlerin: büyük balonda satırlar, küçük balonda üç nokta
    const sat = Math.floor((s[3] - 30) / 38), EN = [.94, .82, 1, .6], ic = s[2] - 64;
    al('#m14-soz1').setAttribute('d', sat < 1 ? '' : Array.from({ length: sat }, (_, i) => `M${s[0] + 32} ${s[1] + s[3] * (i + 1) / (sat + 1)}h${ic * EN[i % 4]}`).join(''));
    const nokta = (id, k, v) => { al(id).setAttribute('transform', `translate(${k[0] + k[2] / 2} ${k[1] + k[3] / 2})`); goster(id, v); };
    nokta('#m14-nokta1', s, sat < 1 ? 1 : 0);
    const n = p < 84 ? ESIK.filter(e => p >= e).length : 0;
    nokta('#m14-nokta2', g, n || p >= 84 ? 0 : 1);
    [...al('#m14-bilgi').children].forEach((e, i) => {
      const o = Math.min(1.35, g[2] / n / 104, g[3] / 92);
      e.style.opacity = i < n ? 1 : 0;
      if (i < n) e.setAttribute('transform', `translate(${g[0] + g[2] * (n > 1 ? .06 + .88 * (i + .5) / n : .5)} ${g[1] + g[3] / 2}) scale(${o})`);
    });
    goster('#m14-kilit', p >= 84 ? 1 : 0);
    al('#m14-kilit').setAttribute('transform', `translate(${g[0] + g[2] / 2} ${g[1] + g[3] / 2 + 6})`);
    // duvardaki gölge ve büyüyen kulak
    const c = sinir(60, 88);
    goster('#m14-golge', c); al('#m14-golge').setAttribute('transform', `translate(130 440) scale(${.72 + .28 * c}) translate(-130 -440)`);
    al('#m14-kulagim').setAttribute('transform', `translate(-10 6) scale(${1 + .55 * sinir(20, 80)})`);
    goster('#m14-agiz', p < 42 ? 1 : 0); goster('#m14-sus', p < 42 ? 0 : 1);
    goster('#m14-rahat', p < 84 ? 1 : 0); goster('#m14-kuskulu', p < 84 ? 0 : 1);
    const d = DURUM.find(x => p < x[0]), kutu = al('#m14-durum');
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
