// 3. yasa: sis. Az olursa nöbetçi görür, kararında kendi gemilerin fenerle anlaşır, çok olursa gemiler çarpışır.
{
  const al = s => document.querySelector('#m3 ' + s), cubuk = al('#m3-sis');
  // ad, açıklama, nöbetçi, gemi görünürlüğü, fener, sis katları (uzak, alçak, orta, yüksek, ön), gemiler [x, y, ölçek, yön]
  const DURUM = [
    ['Her şey ortada.', 'Kulede ateş yandı, nöbetçi avaz avaz bağırıyor. Rakibin hazırlanmak için bol vakti var.', 1, 1, 0, [0, 0, 0, 0, 0], [[112, 416, .62, 1], [312, 470, .94, 1], [478, 414, .56, 1]]],
    ['Direkler görünüyor.', 'Nöbetçi dürbününü doğrulttu. Kaç gemi olduğunu bilmiyor, ama bir şeyler sezdi.', 2, 1, 0, [.9, .92, 0, 0, 0], [[112, 416, .62, 1], [312, 470, .94, 1], [478, 414, .56, 1]]],
    ['Sis kararında.', 'Nöbetçi hiçbir şey görmüyor. Kendi gemilerin ise birbirini fenerinden seçiyor ve aynı yöne gidiyor.', 3, 1, 1, [.9, .92, .74, 0, 0], [[112, 416, .62, 1], [312, 466, .94, 1], [490, 414, .56, 1]]],
    ['Fenerler de kayboldu.', 'Arkadaki gemi sana yolu soramadı ve geri dönüyor. Ne yapmak istediğini artık kendi adamların da bilmiyor.', 3, 1, 0, [1, .95, .8, .8, .5], [[96, 420, .62, -1], [330, 462, .94, 1], [506, 384, .46, -1]]],
    ['Kendi gemine çarptın.', 'Kimseye bir şey söylemedin, iki gemin sisin içinde birbirine bindirdi. Nöbetçi mışıl mışıl uyuyor.', 3, 0, 0, [1, .94, .9, .9, 0], [[60, 400, .4, -1], [312, 440, .86, 1], [500, 436, .8, -1]]],
  ];
  const ciz = () => {
    const n = +cubuk.value, [ad, soz, nob, gem, fen, sis, yer] = DURUM[n];
    for (let k = 1; k <= 3; k++) al('#m3-n' + k).style.display = k === nob ? '' : 'none';
    al('#m3-n0').style.display = n ? 'none' : '';
    al('#m3-carp').style.display = n === 4 ? '' : 'none';
    al('#m3-soru').style.display = n === 3 ? '' : 'none';
    al('#m3-yol').style.display = n === 2 ? '' : 'none';
    al('#m3-gemiler').style.opacity = gem;
    al('#m3-fenerler').style.opacity = fen;
    al('#m3-yildiz').style.opacity = n > 2 ? 0 : 1;
    ['s1', 's2', 's3', 's4', 's5'].forEach((s, k) => { al('#m3-' + s).style.opacity = sis[k]; });
    yer.forEach(([x, y, o, yon], k) => {
      al('#m3-g' + (k + 1)).style.transform = `translate(${x}px, ${y}px) scale(${o * yon}, ${o})`;
      al('#m3-f' + (k + 1)).style.transform = `translate(${x - 100 * o}px, ${y - 118 * o}px) scale(${.6 + o * .55})`;
    });
    const b = document.createElement('b'); b.textContent = ad;
    al('#m3-durum').replaceChildren(b, ' ' + soz);
    cubuk.setAttribute('aria-valuetext', ad);
  };
  ciz();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    ['g1', 'g2', 'g3', 'f1', 'f2', 'f3', 's1', 's2', 's3', 's4', 's5', 'gemiler', 'fenerler'].forEach(s => { al('#m3-' + s).style.transition = 'transform .7s ease-in-out, opacity .7s'; });
  cubuk.addEventListener('input', ciz);
}
