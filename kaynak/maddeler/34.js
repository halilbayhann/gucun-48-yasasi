// 34. yasa: duruş çubuğu. Kapı kişinin duruşuna göre açılır; fazla şişen içeri sığmaz.
{
  const al = s => document.querySelector('#m34 ' + s), cubuk = al('#m34-cubuk');
  const DURUM = [
    [18, 'Kapı seni görmedi.', 'Gözü yerde, sesi içinde. Tacı kendi başında, ama önce o unutmuş.'],
    [42, 'Kapı aralandı.', 'Başını biraz kaldırdı. İçeriden biri dönüp baktı.'],
    [66, 'Kapı açıldı.', 'Omuzlar geride, bakış karşıda. Kimseye bir şey kanıtlamaya çalışmıyor.'],
    [84, 'Biraz fazla.', 'Çene yukarıda, göğüs önde. Selam vermeyi unuttu, içeride fark ettiler.'],
    [101, 'Kapıya sığmadı.', 'Kapı ardına kadar açık. İçeri girmesine engel olan artık yalnız kendisi.'],
  ];
  const ciz = () => {
    const p = +cubuk.value, sinir = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const ac = sinir(0, 46), bukuk = 1 - ac, sis = sinir(62, 100);
    // Kapı kanadı: dış kenarı yaklaştıkça hem daralır hem büyür.
    const dis = 634 - 188 * (1 - .8 * ac), buyu = 26 * ac;
    const n = (u, v) => [634 - (634 - dis) * u, (124 - buyu * u) + (436 + 2 * buyu * u) * v];
    const dort = (a, b, c, d) => 'M' + [n(a, b), n(c, b), n(c, d), n(a, d)].map(x => x.map(y => y.toFixed(1)).join(' ')).join('L') + 'Z';
    const [ux, uy] = n(1, 0), ay = n(1, 1)[1], [kx, ky] = n(.93, .475);
    al('#m34-kanat').setAttribute('d', dort(0, 0, 1, 1));
    al('#m34-kenar').setAttribute('d', `M${ux} ${uy}h${-7 * ac}V${ay}h${7 * ac}Z`);
    al('#m34-pano').setAttribute('d', dort(.14, .06, .86, .42) + dort(.14, .52, .86, .93));
    al('#m34-pano2').setAttribute('d', dort(.14, .06, .3, .42) + dort(.14, .52, .3, .93));
    al('#m34-kol').setAttribute('cx', kx); al('#m34-kol').setAttribute('cy', ky);
    al('#m34-isik').setAttribute('opacity', .5 * ac);
    const x = 26 * ac - 6 * sis, don = (s, t) => al(s).setAttribute('transform', t);
    don('#m34-kisi', `translate(${x} ${-8 * sis})`);
    don('#m34-golge', `translate(${x} 0)`);
    don('#m34-govde', `rotate(${38 * bukuk - 6 * sis} 236 392)`);
    don('#m34-bas', `translate(0 ${-26 * sis}) rotate(${22 * bukuk - 13 * sis} 234 250)`);
    don('#m34-tacim', `translate(${16 * bukuk} ${10 * bukuk}) rotate(${20 * bukuk - 6 * sis} 240 128) translate(240 128) scale(${1 + .12 * sis}) translate(-240 -128)`);
    don('#m34-kolu', `translate(${-30 * sis} 0) rotate(${34 * sis - 38 * bukuk} 233 276)`);
    don('#m34-sisme', `translate(238 330) scale(${1 + 1.75 * sis} ${1 + .5 * sis}) translate(-238 -330)`);
    al('#m34-agiz').setAttribute('d', p < 30 ? 'M272 224C276 218 282 217 287 220' : p < 66 ? 'M272 221C278 222 284 221 288 219' : 'M268 216C274 224 284 224 290 214');
    const d = DURUM.find(y => p < y[0]), kutu = al('#m34-durum');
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
