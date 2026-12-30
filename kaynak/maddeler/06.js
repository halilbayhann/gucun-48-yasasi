// 6. yasa: lamba. Kapalıyken tabak görünmez, kararında herkes tabağa bakar, sonuna kadar açılınca herkes gözünü kapatır.
{
  const al = s => document.querySelector('#m6 ' + s), cubuk = al('#m6-isik'), NS = 'http://www.w3.org/2000/svg';
  const DURUM = [
    [0, 'Karanlıktasın.', 'Tabağı sen yaptın. Kimse dönüp bakmadı, çünkü orada olduğunu bilen yok.'],
    [2, 'Bir iki baş döndü.', 'Seni seçebiliyorlar. Elindekinin ne olduğunu henüz anlamadılar.'],
    [6, 'Herkes tabağa bakıyor.', 'Işık yaptığın işin üstünde. Seni onunla hatırlayacaklar.'],
    [8, 'Gözler kısıldı.', 'Tabağın deseni solmaya başladı. Konuşulan artık tabak olmaktan çıktı, herkes ışıktan söz ediyor.'],
    [10, 'Herkes gözünü kapattı.', 'Bütün dikkat sende ve kimse seni göremiyor. Tabak ne zaman kayboldu, bilen yok.'],
  ];
  // karanlıktaki ve ışıktaki renkler
  const RENK = {
    '--mont': ['#75616c', '#ffd83d'], '--montg': ['#5f4d57', '#dba91c'], '--sac': ['#3c2a33', '#4a1f12'], '--oten': ['#a48f99', '#ffd9c2'], '--oteng': ['#8b7681', '#eeb395'],
    '--atki': ['#665660', '#6fe0d2'], '--cizme': ['#4a3843', '#1f9c8d'], '--tbk': ['#a3929b', '#ffffff'], '--tbkg': ['#8c7a84', '#d8ccd2'], '--mavi': ['#6f5e68', '#1f9c8d'], '--gul': ['#7b6873', '#d81b60'],
  };
  const KALABALIK = { '--ten': ['#a48f99', '#f6cfb9'], '--teng': ['#8b7681', '#dba88e'] };
  const kar = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const boya = (kutu, renkler, t) => { for (const r in renkler) kutu.style.setProperty(r, kar(...renkler[r], t)); };
  const parca = (kutu, ad, oz) => { const e = document.createElementNS(NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); kutu.append(e); return e; };
  const kisiler = [...document.querySelectorAll('#m6 #m6-kalabalik > g')].map((g, i) => {
    const y = g.querySelector('[data-yuz]'), k = g.querySelector('[data-kol]');
    const goz = [0, 1].map(() => parca(y, 'circle', { r: 5.5, fill: '#330416' }));
    const kisik = parca(y, 'path', { fill: 'none', stroke: '#330416', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const agiz = parca(y, 'path', { fill: 'none', stroke: '#330416', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    // yüzü örten kol: dirsek dışarıda, el gözün önünde
    parca(k, 'path', { d: 'M78 182L52 40', fill: 'none', stroke: k.dataset.kol, 'stroke-width': 42, 'stroke-linecap': 'round' });
    parca(k, 'path', { d: 'M-34 -14C-38 -30 -22 -36 -10 -32L42 -26C68 -24 80 0 72 22C64 42 36 40 24 26L-24 4C-32 0 -34 -8 -34 -14Z', fill: 'var(--ten)' });
    parca(k, 'path', { d: 'M-24 -16L24 -10M-22 -3L20 6', fill: 'none', stroke: 'var(--teng)', 'stroke-width': 4, 'stroke-linecap': 'round' });
    return { goz, kisik, agiz, k, esik: [1, 2, 3, 3][i] };
  });
  const ciz = () => {
    const n = +cubuk.value, [, ad, soz] = DURUM.find(d => n <= d[0]), t = Math.min(1, n / 3);
    boya(al('#m6-orta'), RENK, t); boya(al('#m6-kalabalik'), KALABALIK, t * .85);
    al('#m6-karart').setAttribute('opacity', n > 8 ? .55 : Math.max(.08, .62 - n * .14));
    const w = n ? 60 + n * 24 : 0;
    al('#m6-koni').setAttribute('d', n ? `M310 97H410L${360 + w} 600H${360 - w}Z` : ''); al('#m6-koni').setAttribute('opacity', Math.min(1, .3 + n * .08));
    al('#m6-cam').setAttribute('fill', n ? kar('#ffcf3f', '#ffffff', t) : '#6b5560');
    al('#m6-ak').setAttribute('opacity', [0, 0, 0, 0, 0, 0, 0, .42, .62, .93, 1][n]);
    al('#m6-oa').setAttribute('d', n < 1 ? 'M350 243H372' : n < 3 ? 'M349 240Q361 248 373 240' : 'M345 236Q361 256 377 236');
    kisiler.forEach(({ goz, kisik, agiz, k, esik }) => {
      const bakar = n >= esik, kisar = n > 6, orter = n > 8;
      goz.forEach((g, i) => { g.style.display = kisar ? 'none' : ''; g.setAttribute('cx', (bakar ? -2 : -30) + i * (bakar ? 30 : 28)); g.setAttribute('cy', bakar ? -6 : 2); });
      kisik.setAttribute('d', kisar ? 'M-12 -12L4 -4L-12 2M36 -12L20 -4L36 2' : '');
      agiz.setAttribute('d', orter ? 'M-14 34Q-7 26 0 33T14 32' : kisar ? 'M-4 28H20' : bakar ? 'M-6 20Q10 36 26 20' : 'M-26 27H-8');
      k.style.display = orter ? '' : 'none';
    });
    const b = document.createElement('b'); b.textContent = ad;
    al('#m6-durum').replaceChildren(b, ' ' + soz);
    cubuk.setAttribute('aria-valuetext', ad);
  };
  ciz();
  cubuk.addEventListener('input', ciz);
}
