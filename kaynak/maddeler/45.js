// 45. yasa: denizdeki geminin tahtaları. Marangoz bir seferde en çok üç tahtaya yetişir.
{
  const kok = document.querySelector('#m45'), cubuk = kok.querySelector('#m45-tahta'), kutu = kok.querySelector('#m45-durum');
  const gemi = kok.querySelector('#m45-gemi'), tahtalar = [...kok.querySelectorAll('[data-t]')];
  const SIRA = [4, 1, 8, 5, 0, 6, 9, 2, 7, 3];
  const EGIM = [[16, 0], [0, -1], [0, -1], [0, -1], [14, 2.5], [22, 4], [32, 6], [56, 9], [74, 12], [94, 15], [116, 18]];
  const ciz = () => {
    const n = +cubuk.value, s = n === 0 ? 0 : n < 4 ? 1 : n < 7 ? 2 : 3;
    SIRA.forEach((t, i) => {
      tahtalar[t].setAttribute('fill', i < n ? '#ffc987' : '#8b5a33');
      if (i >= 3 && i < n) tahtalar[t].setAttribute('display', 'none'); else tahtalar[t].removeAttribute('display');
    });
    gemi.setAttribute('transform', `translate(0 ${EGIM[n][0]}) rotate(${EGIM[n][1]} 360 420)`);
    kok.querySelectorAll('.sahne [data-s]').forEach(g => {
      if (g.dataset.s.split(' ').includes(String(s))) g.removeAttribute('display'); else g.setAttribute('display', 'none');
    });
    const [ad, metin] = [
      ['Çürüyor.', 'Kimse rahatsız edilmedi, kimse itiraz etmedi. Yosun tutan tahtaların arasından su girmeye devam ediyor.'],
      ['Yol alıyor.', `${n} yeni tahta çakıldı, eskiler bu sırada gemiyi taşıdı. Sıradaki limana kadar bir iki tahta daha değişir.`],
      ['Su alıyor.', `${n} tahta birden söküldü, marangoz üçüne yetişebildi. Tayfa kovaya koştu, dümene bakan kalmadı.`],
      ['Batıyor.', `${n} tahta birden söküldü. Yeni tahtalar eskilerinden iyiydi, onları çakacak zaman kalmadı.`],
    ][s];
    const b = document.createElement('b'); b.textContent = ad;
    kutu.replaceChildren(b, ' ' + metin);
    cubuk.setAttribute('aria-valuetext', `${n} tahta: ${ad}`);
  };
  cubuk.addEventListener('input', ciz);
  ciz();
}
