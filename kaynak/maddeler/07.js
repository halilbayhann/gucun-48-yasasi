// 7. yasa: taş ve taşıyanlar. Adı silinen gider, taş yatar, yalnız "SEN" kalınca yere düşer.
{
  const al = s => document.querySelector('#m7 ' + s), cubuk = al('#m7-ad'), NS = 'http://www.w3.org/2000/svg';
  const X = [140, 255, 465, 580], RENK = ['#14645d', '#b94568', '#325692', '#4c7a30'];
  // ad, açıklama, taşın açısı, döndüğü x, üsttekinin yeri
  const DURUM = [
    ['Kaidede tek ad var.', 'Taş yerde, adın kocaman. Okuyacak kimse kalmadı.', -3, 360, 360],
    ['Son kişi de zorlanıyor.', 'Adem tek başına tutmaya çalışıyor. Yükseldiğin yer artık bir kaydırak.', 20, 140, 470],
    ['İki kişi eksildi.', 'Cemile de adını aradı, bulamadı. Taş ağırlaşmadı, taşıyan azaldı.', 10, 255, 380],
    ['Erdal gitti.', 'Kavga çıkarmadı, adının olmadığını gördü ve ertesi sabah gelmedi. Taş hafifçe yana yattı.', 4, 465, 360],
    ['Taş dimdik.', 'Beş ad kazılı. En yüksekteki yine sensin ve kimse bundan rahatsız değil.', 0, 360, 360],
  ];
  const parca = (kutu, ad, oz) => { const e = document.createElementNS(NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); kutu.append(e); return e; };
  const cizgi = { fill: 'none', stroke: '#2c0e04', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  const kisiler = X.map((x, i) => {
    const g = al(`[data-kisi="${i}"]`), y = g.querySelector('[data-yuz]');
    parca(y, 'circle', { cx: -11, cy: 396, r: 4.5, fill: '#2c0e04' }); parca(y, 'circle', { cx: 13, cy: 396, r: 4.5, fill: '#2c0e04' });
    return { x, g, kas: parca(y, 'path', cizgi), agiz: parca(y, 'path', cizgi), ter: parca(y, 'path', { fill: '#a9e3f2' }), kol: [0, 1].map(() => parca(al('#m7-kollar'), 'path', { stroke: RENK[i] })), el: [0, 1].map(() => parca(al('#m7-eller'), 'ellipse', { rx: 15, ry: 11 })) };
  });
  const ciz = () => {
    const n = +cubuk.value, [ad, soz, aci, px, ux] = DURUM[n], r = aci * Math.PI / 180, dus = n ? 0 : 208;
    const goster = (s, v) => { al(s).style.display = v ? '' : 'none'; };
    al('#m7-tas').setAttribute('transform', `translate(0 ${dus}) rotate(${aci} ${px} 300)`);
    kisiler.forEach(({ x, g, kas, agiz, ter, kol, el }, i) => {
      const var_ = i < n, zor = n < 3;
      g.style.display = var_ ? '' : 'none'; al('#m7-yerler').children[i].style.display = var_ ? 'none' : '';
      al('#m7-adlar').children[i].style.display = var_ ? '' : 'none'; al('#m7-silik').children[i].style.display = var_ ? 'none' : '';
      kas.setAttribute('d', zor ? 'M-19 384L-5 389M21 384L7 389' : ''); agiz.setAttribute('d', i === 3 ? 'M-7 422Q0 427 7 422' : zor ? 'M-10 420L-5 414L0 420L5 414L10 420' : 'M-10 412Q1 424 12 412');
      ter.setAttribute('d', zor ? 'M-46 372C-52 382 -50 390 -44 390S-38 382 -46 372ZM48 384C42 394 44 402 50 402S56 394 48 384Z' : '');
      [-1, 1].forEach((yon, k) => {
        const hx = x + yon * 43, ex = px + (hx - px) * Math.cos(r), ey = 300 + (hx - px) * Math.sin(r);
        kol[k].style.display = el[k].style.display = var_ ? '' : 'none';
        kol[k].setAttribute('d', `M${x + yon * 42} 478Q${x + yon * 62} ${(478 + ey) / 2} ${ex} ${ey + 6}`);
        el[k].setAttribute('cx', ex); el[k].setAttribute('cy', ey - 3); el[k].setAttribute('transform', `rotate(${aci} ${ex} ${ey - 3})`);
      });
    });
    goster('#m7-catlak', n === 0); goster('#m7-ayakta', n > 0); goster('#m7-oturan', n === 0); goster('#m7-gururlu', n > 2); goster('#m7-sendeler', n > 0 && n < 3);
    al('#m7-sen').setAttribute('font-size', n ? 44 : 74); al('#m7-sen').setAttribute('y', n ? 268 : 278);
    al('#m7-ustteki').setAttribute('transform', `translate(${ux} 203)${n === 1 ? ' rotate(14)' : n === 2 ? ' rotate(-16)' : ''}`);
    al('#m7-ustbas').setAttribute('transform', n ? '' : 'translate(0 44)');
    al('#m7-uagiz').setAttribute('d', ['M-8 -156Q1 -164 10 -156', 'M-6 -158A7 7 0 1 0 8 -158A7 7 0 1 0 -6 -158', 'M-8 -156L-3 -161L2 -156L7 -161L12 -156', 'M-8 -158H10', 'M-9 -162Q1 -150 11 -162'][n]);
    const b = document.createElement('b'); b.textContent = ad;
    al('#m7-durum').replaceChildren(b, ' ' + soz);
    cubuk.setAttribute('aria-valuetext', ad);
  };
  ciz();
  cubuk.addEventListener('input', ciz);
}
